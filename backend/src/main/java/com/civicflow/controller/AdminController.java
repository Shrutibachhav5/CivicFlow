package com.civicflow.controller;

import com.civicflow.entity.User;
import com.civicflow.service.OfficerService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/admin/officers")
public class AdminController {

    private final OfficerService officerService;

    public AdminController(OfficerService officerService) {
        this.officerService = officerService;
    }

    @GetMapping
    public ResponseEntity<List<OfficerResponse>> getAllOfficers() {

        List<OfficerResponse> officers =
                officerService.getAllOfficers()
                        .stream()
                        .map(officer -> new OfficerResponse(
                                officer.getId(),
                                officer.getFullName(),
                                officer.getEmail(),
                                officer.getRole(),
                                officer.getCreatedAt()
                        ))
                        .toList();

        return ResponseEntity.ok(officers);
    }

    @PostMapping
    public ResponseEntity<OfficerResponse> createOfficer(
            @Valid @RequestBody OfficerRequest request) {

        User officer = officerService.createOfficer(
                request.fullName(),
                request.email(),
                request.password()
        );

        OfficerResponse response = new OfficerResponse(
                officer.getId(),
                officer.getFullName(),
                officer.getEmail(),
                officer.getRole(),
                officer.getCreatedAt()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}/password")
    public ResponseEntity<PasswordResetResponse> resetOfficerPassword(
            @PathVariable Long id,
            @Valid @RequestBody ResetPasswordRequest request) {

        officerService.resetOfficerPassword(id, request.password());

        return ResponseEntity.ok(
                new PasswordResetResponse(
                        "Officer password updated successfully"
                )
        );
    }

    public record OfficerRequest(
            @NotBlank
            @Size(max = 100)
            String fullName,

            @NotBlank
            @Email
            String email,

            @NotBlank
            @Size(min = 8, max = 72)
            String password
    ) {}

    public record ResetPasswordRequest(
            @NotBlank
            @Size(min = 8, max = 72)
            String password
    ) {}

    public record OfficerResponse(
            Long id,
            String fullName,
            String email,
            User.Role role,
            LocalDateTime createdAt
    ) {}

    public record PasswordResetResponse(String message) {}
}