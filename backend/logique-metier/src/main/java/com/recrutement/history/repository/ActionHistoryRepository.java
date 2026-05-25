package com.recrutement.history.repository;

import com.recrutement.history.model.ActionHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActionHistoryRepository extends JpaRepository<ActionHistory, Long> {
    List<ActionHistory> findByCandidateIdOrderByCreatedAtDesc(Long candidateId);
    List<ActionHistory> findByApplicationIdOrderByCreatedAtDesc(Long applicationId);
}
