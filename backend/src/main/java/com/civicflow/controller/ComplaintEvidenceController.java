package com.civicflow.controller;

import com.civicflow.entity.Complaint;
import com.civicflow.repository.ComplaintRepository;
import com.civicflow.service.MediaStorageService;
import com.civicflow.service.MediaStorageService.StoredMedia;

import org.springframework.core.io.Resource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintEvidenceController {

    private final ComplaintRepository complaintRepository;
    private final MediaStorageService mediaStorageService;

    public ComplaintEvidenceController(
            ComplaintRepository complaintRepository,
            MediaStorageService mediaStorageService) {

        this.complaintRepository = complaintRepository;
        this.mediaStorageService = mediaStorageService;
    }

    @PostMapping(
        value = "/{id}/evidence",
        consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> uploadEvidence(
            @PathVariable("id") Long id,
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {

        Complaint complaint = complaintRepository.findById(id)
            .orElse(null);

        if (complaint == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Complaint not found."));
        }

        if (complaint.getCitizen() == null
                || !complaint.getCitizen().getEmail()
                    .equalsIgnoreCase(authentication.getName())) {

            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(Map.of("message", "You cannot upload evidence for this complaint."));
        }

        if (complaint.getEvidenceFileName() != null) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(Map.of("message", "Evidence has already been uploaded."));
        }

        try {
            StoredMedia stored = mediaStorageService.store(file);

            complaint.setEvidenceFileName(stored.fileName());
            complaint.setEvidenceContentType(stored.contentType());

            complaintRepository.save(complaint);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                    "message", "Evidence uploaded successfully.",
                    "complaintId", complaint.getId(),
                    "fileName", stored.fileName(),
                    "contentType", stored.contentType()
                )
            );

        } catch (IllegalArgumentException exception) {
            return ResponseEntity.badRequest().body(
                Map.of("message", exception.getMessage())
            );

        } catch (IOException exception) {
            return ResponseEntity.internalServerError().body(
                Map.of("message", "Could not save the evidence file.")
            );
        }
    }

    @GetMapping("/{id}/evidence")
    public ResponseEntity<?> viewEvidence(
            @PathVariable("id") Long id,
            Authentication authentication) {

        Complaint complaint = complaintRepository.findById(id)
            .orElse(null);

        if (complaint == null) {
            return ResponseEntity.notFound().build();
        }

        boolean isAdmin = authentication.getAuthorities().stream()
            .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        boolean isCitizen = complaint.getCitizen() != null
            && complaint.getCitizen().getEmail()
                .equalsIgnoreCase(authentication.getName());

        boolean isAssignedOfficer =
            complaint.getAssignedOfficer() != null
            && complaint.getAssignedOfficer().getEmail()
                .equalsIgnoreCase(authentication.getName());

        if (!isAdmin && !isCitizen && !isAssignedOfficer) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(Map.of("message", "You cannot view this evidence."));
        }

        String fileName = complaint.getEvidenceFileName();

        if (fileName == null || fileName.isBlank()) {
            return ResponseEntity.notFound().build();
        }

        try {
            Path filePath = mediaStorageService.getFilePath(fileName);

            if (!Files.isRegularFile(filePath)) {
                return ResponseEntity.notFound().build();
            }

            Resource resource = new FileSystemResource(filePath);

            String contentType = complaint.getEvidenceContentType();

            if (contentType == null || contentType.isBlank()) {
                contentType = "application/octet-stream";
            }

            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(
                    HttpHeaders.CONTENT_DISPOSITION,
                    ContentDisposition.inline()
                        .filename(fileName)
                        .build()
                        .toString()
                )
                .header("X-Content-Type-Options", "nosniff")
                .body(resource);

        } catch (IllegalArgumentException exception) {
          return ResponseEntity.internalServerError().build();
}
    }
}