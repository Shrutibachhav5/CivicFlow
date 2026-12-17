
package com.civicflow.controller;

import com.civicflow.entity.Complaint;
import com.civicflow.service.ComplaintService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/citizen/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    public ResponseEntity<ComplaintResponse> submitComplaint(
            @Valid @RequestBody ComplaintRequest request,
            Authentication authentication) {

        Complaint complaint = complaintService.submitComplaint(
                authentication.getName(),
                request.title(),
                request.description(),
                request.category(),
                request.location()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(toResponse(complaint));
    }

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getMyComplaints(
            Authentication authentication) {

        List<ComplaintResponse> complaints =
                complaintService.getMyComplaints(authentication.getName())
                        .stream()
                        .map(ComplaintController::toResponse)
                        .toList();

        return ResponseEntity.ok(complaints);
    }

    private static ComplaintResponse toResponse(Complaint complaint) {
        return new ComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getCategory(),
                complaint.getLocation(),
                complaint.getStatus(),
                complaint.getCreatedAt()
        );
    }

    public record ComplaintRequest(
            @NotBlank
            @Size(max = 150)
            String title,

            @NotBlank
            @Size(max = 2000)
            String description,

            @NotBlank
            @Size(max = 100)
            String category,

            @NotBlank
            @Size(max = 255)
            String location
    ) {}

    public record ComplaintResponse(
            Long id,
            String title,
            String description,
            String category,
            String location,
            Complaint.Status status,
            LocalDateTime createdAt
    ) {}
}
