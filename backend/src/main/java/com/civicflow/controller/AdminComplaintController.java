package com.civicflow.controller;

import com.civicflow.entity.Complaint;
import com.civicflow.repository.ComplaintRepository;
import com.civicflow.service.ComplaintAssignmentService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/admin/complaints")
public class AdminComplaintController {

    private final ComplaintAssignmentService assignmentService;
    private final ComplaintRepository complaintRepository;

    public AdminComplaintController(
            ComplaintAssignmentService assignmentService,
            ComplaintRepository complaintRepository) {
        this.assignmentService = assignmentService;
        this.complaintRepository = complaintRepository;
    }

    @GetMapping
    public ResponseEntity<List<AdminComplaintResponse>> getAllComplaints() {

        List<AdminComplaintResponse> complaints =
                complaintRepository.findAllByOrderByCreatedAtDesc()
                        .stream()
                        .map(AdminComplaintController::toResponse)
                        .toList();

        return ResponseEntity.ok(complaints);
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<AssignmentResponse> assignComplaint(
            @PathVariable Long id,
            @Valid @RequestBody AssignmentRequest request,
            java.security.Principal principal) {

        Complaint complaint = assignmentService.assignComplaint(
                id,
                request.departmentId(),
                request.officerId(),
                principal.getName()
        );

        AssignmentResponse response = new AssignmentResponse(
                complaint.getId(),
                complaint.getDepartment().getId(),
                complaint.getDepartment().getName(),
                complaint.getAssignedOfficer().getId(),
                complaint.getAssignedOfficer().getFullName()
        );

        return ResponseEntity.ok(response);
    }

    private static AdminComplaintResponse toResponse(Complaint complaint) {

        return new AdminComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),

                complaint.getOriginalLanguage(),
                complaint.getTranslatedTitle(),
                complaint.getTranslatedDescription(),
                complaint.getTranslationStatus(),

                complaint.getCategory(),
                complaint.getLocation(),
                complaint.getPhotoUrl(),

                // Evidence information
                complaint.getEvidenceFileName(),
                complaint.getEvidenceContentType(),

                complaint.getStatus(),
                complaint.getCreatedAt(),

                complaint.getCitizen() != null
                        ? complaint.getCitizen().getId() : null,

                complaint.getCitizen() != null
                        ? complaint.getCitizen().getFullName() : null,

                complaint.getCitizen() != null
                        ? complaint.getCitizen().getEmail() : null,

                complaint.getDepartment() != null
                        ? complaint.getDepartment().getId() : null,

                complaint.getDepartment() != null
                        ? complaint.getDepartment().getName() : null,

                complaint.getAssignedOfficer() != null
                        ? complaint.getAssignedOfficer().getId() : null,

                complaint.getAssignedOfficer() != null
                        ? complaint.getAssignedOfficer().getFullName() : null
        );
    }

    public record AssignmentRequest(
            @NotNull Long departmentId,
            @NotNull Long officerId
    ) {}

    public record AssignmentResponse(
            Long complaintId,
            Long departmentId,
            String departmentName,
            Long officerId,
            String officerName
    ) {}

    public record AdminComplaintResponse(
            Long id,
            String title,
            String description,
            String originalLanguage,
            String translatedTitle,
            String translatedDescription,
            String translationStatus,
            String category,
            String location,
            String photoUrl,
            String evidenceFileName,
            String evidenceContentType,
            Complaint.Status status,
            LocalDateTime createdAt,
            Long citizenId,
            String citizenName,
            String citizenEmail,
            Long departmentId,
            String departmentName,
            Long officerId,
            String officerName
    ) {}
}