package com.recrutement.offer.service;

import com.recrutement.candidate.model.Candidate;
import com.recrutement.candidate.service.CandidateService;
import com.recrutement.history.service.ActionHistoryService;
import com.recrutement.offer.model.Offer;
import com.recrutement.offer.repository.OfferRepository;
import com.recrutement.recruitment.model.Application;
import com.recrutement.recruitment.model.ApplicationStatus;
import com.recrutement.recruitment.model.Job;
import com.recrutement.recruitment.service.RecruitmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OfferService {

    private final OfferRepository offerRepository;
    private final CandidateService candidateService;
    private final RecruitmentService recruitmentService;
    private final ActionHistoryService actionHistoryService;
    private final RabbitTemplate rabbitTemplate;

    public List<Offer> getAll() {
        return offerRepository.findAll();
    }

    public Offer getById(Long id) {
        return offerRepository.findById(id).orElseThrow(() -> new RuntimeException("Offre non trouvée"));
    }

    public Offer generate(Long applicationId, Double salary, LocalDate startDate, String actor) {
        Application app = recruitmentService.getApplicationById(applicationId);
        Candidate candidate = candidateService.getCandidateById(app.getCandidateId());
        Job job = recruitmentService.getJobById(app.getJobId());

        String letter = String.format(
                "Madame, Monsieur %s %s,\n\nNous avons le plaisir de vous proposer le poste de %s pour un salaire annuel brut de %.0f €, avec une date de début prévue le %s.\n\nCordialement,\nService RH",
                candidate.getFirstName(), candidate.getLastName(), job.getTitle(),
                salary != null ? salary : 0, startDate != null ? startDate : LocalDate.now().plusMonths(1));

        Offer offer = Offer.builder()
                .candidateId(app.getCandidateId())
                .applicationId(applicationId)
                .salaryOffer(salary)
                .positionTitle(job.getTitle())
                .offerLetterContent(letter)
                .status("GENERATED")
                .expirationDate(LocalDate.now().plusDays(14))
                .build();

        Offer saved = offerRepository.save(offer);
        actionHistoryService.record(app.getCandidateId(), applicationId, "OFFER_GENERATED", actor, "Offre générée");
        return saved;
    }

    public Offer send(Long id, String actor) {
        Offer offer = getById(id);
        offer.setStatus("SENT");
        offer.setSentDate(LocalDate.now());
        Offer saved = offerRepository.save(offer);

        Candidate candidate = candidateService.getCandidateById(offer.getCandidateId());
        Map<String, Object> payload = new HashMap<>();
        payload.put("email", candidate.getEmail());
        payload.put("recipientName", candidate.getFirstName() + " " + candidate.getLastName());
        payload.put("subject", "[PFA Recrutement] Offre d'embauche - " + offer.getPositionTitle());
        payload.put("message", offer.getOfferLetterContent());
        payload.put("type", "EMAIL");
        rabbitTemplate.convertAndSend("recruitment.exchange", "recruitment.routing.key", payload);

        actionHistoryService.record(offer.getCandidateId(), offer.getApplicationId(), "OFFER_SENT", actor, "Offre envoyée par email");
        return saved;
    }

    public Offer respond(Long id, boolean accepted, String actor) {
        Offer offer = getById(id);
        offer.setStatus(accepted ? "ACCEPTED" : "REJECTED");
        Offer saved = offerRepository.save(offer);

        Application app = recruitmentService.getApplicationById(offer.getApplicationId());
        recruitmentService.updateStatusInternal(app.getId(), accepted ? ApplicationStatus.SELECTIONNE : ApplicationStatus.REJETE, actor);

        actionHistoryService.record(offer.getCandidateId(), offer.getApplicationId(),
                accepted ? "OFFER_ACCEPTED" : "OFFER_REJECTED", actor,
                accepted ? "Offre acceptée" : "Offre refusée");
        return saved;
    }
}
