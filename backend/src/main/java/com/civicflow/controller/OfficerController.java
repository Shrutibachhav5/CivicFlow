
package com.civicflow.controller;

import com.civicflow.entity.Complaint;
import com.civicflow.service.OfficerComplaintService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/officer/complaints")
public class OfficerController {

    private final OfficerComplaintService complaintService;

    public OfficerController(OfficerComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getAssignedComplaints(
            Authentication authentication) {

        List<ComplaintResponse> complaints =
                complaintService.getAssignedComplaints(
                        authentication.getName())
                        .stream()
                        .map(OfficerController::toResponse)
                        .toList();

        return ResponseEntity.ok(complaints);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ComplaintResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusRequest request,
            Authentication authentication) {

        Complaint complaint =
                complaintService.updateComplaintStatus(
                        id,
                        authentication.getName(),
                        request.status(),
                        request.resolutionRemarks());

        return ResponseEntity.ok(toResponse(complaint));
    }

    private static ComplaintResponse toResponse(Complaint complaint) {

        return new ComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getCategory(),
                complaint.getLocation(),
                complaint.getEvidenceFileName(),
                complaint.getEvidenceContentType(),
                complaint.getStatus(),
                complaint.getCreatedAt(),
                complaint.getResolutionRemarks(),
                complaint.getResolvedAt(),
                complaint.getOriginalLanguage(),
                complaint.getTranslatedTitle(),
                complaint.getTranslatedDescription(),
                complaint.getTranslationStatus()
        );
    }

    public record StatusRequest(
            @NotNull Complaint.Status status,

            @Size(max = 2000)
            String resolutionRemarks
    ) {}

    public record ComplaintResponse(
            Long id,
            String title,
            String description,
            String category,
            String location,
            String evidenceFileName,
            String evidenceContentType,
            Complaint.Status status,
            LocalDateTime createdAt,
            String resolutionRemarks,
            LocalDateTime resolvedAt,
            String originalLanguage,
            String translatedTitle,
            String translatedDescription,
            String translationStatus
    ) {}
}
