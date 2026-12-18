package com.civicflow.controller;

import com.civicflow.entity.Complaint;
import com.civicflow.service.ComplaintAssignmentService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/admin/complaints")
public class AdminComplaintController {

    private final ComplaintAssignmentService assignmentService;

    public AdminComplaintController(
            ComplaintAssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @PutMapping("/{id}/assign")
    public ResponseEntity<AssignmentResponse> assignComplaint(
            @PathVariable Long id,
            @Valid @RequestBody AssignmentRequest request,
            Principal principal) {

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
}