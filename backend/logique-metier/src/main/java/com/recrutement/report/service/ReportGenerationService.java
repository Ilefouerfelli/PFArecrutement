package com.recrutement.report.service;

import com.recrutement.report.dto.ReportDto;
import com.recrutement.report.dto.ReportRequestDto;
import com.opencsv.CSVWriter;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.OutputStreamWriter;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@Slf4j
public class ReportGenerationService {

    /**
     * Generates a simple report either as PDF or CSV based on the request type.
     * In a real scenario we would fetch data from repositories (Application, Job, etc.)
     * and build a meaningful report. Here we generate mock data for demonstration.
     */
    public ReportDto generateReport(ReportRequestDto request) {
        ReportDto dto = new ReportDto();
        dto.setTitle("Rapport de recrutement");
        dto.setDescription("Report from " + request.getStartDate() + " to " + request.getEndDate());
        dto.setGeneratedAt(LocalDateTime.now());

        if ("PDF".equalsIgnoreCase(request.getType())) {
            dto.setData(createPdfReport());
        } else if ("CSV".equalsIgnoreCase(request.getType())) {
            dto.setData(createCsvReport());
        } else {
            throw new IllegalArgumentException("Unsupported report type: " + request.getType());
        }
        return dto;
    }

    private byte[] createPdfReport() {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            PdfWriter writer = new PdfWriter(baos);
            com.itextpdf.kernel.pdf.PdfDocument pdf = new com.itextpdf.kernel.pdf.PdfDocument(writer);
            Document document = new Document(pdf);
            document.add(new Paragraph("Rapport de recrutement"));
            document.add(new Paragraph("Généré le : " + LocalDateTime.now()));
            // Mock table data
            document.add(new Paragraph("\nDonnées du rapport :"));
            document.add(new Paragraph("- Candidat A : 5 entretiens"));
            document.add(new Paragraph("- Candidat B : 3 entretiens"));
            document.close();
            return baos.toByteArray();
        } catch (Exception e) {
            log.error("Error generating PDF report", e);
            throw new RuntimeException(e);
        }
    }

    private byte[] createCsvReport() {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream();
             OutputStreamWriter osw = new OutputStreamWriter(baos);
             CSVWriter writer = new CSVWriter(osw)) {
            // Header
            String[] header = {"Candidate", "Interviews"};
            writer.writeNext(header);
            // Mock rows
            List<String[]> rows = new ArrayList<>();
            rows.add(new String[]{"Candidat A", "5"});
            rows.add(new String[]{"Candidat B", "3"});
            writer.writeAll(rows);
            writer.flush();
            return baos.toByteArray();
        } catch (Exception e) {
            log.error("Error generating CSV report", e);
            throw new RuntimeException(e);
        }
    }
}
