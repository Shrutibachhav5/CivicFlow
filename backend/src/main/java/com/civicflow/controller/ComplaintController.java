
package com.civicflow.controller;

import com.civicflow.entity.Complaint;
import com.civicflow.service.ComplaintService;
import com.civicflow.service.DepartmentRecommendationService;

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
    private final DepartmentRecommendationService recommendationService;

    public ComplaintController(
            ComplaintService complaintService,
            DepartmentRecommendationService recommendationService) {
        this.complaintService = complaintService;
        this.recommendationService = recommendationService;
    }

    @PostMapping("/check-duplicates")
    public ResponseEntity<DuplicateCheckResponse> checkDuplicates(
            @Valid @RequestBody ComplaintRequest request) {

        List<ComplaintService.DuplicateMatch> matches =
                complaintService.findPotentialDuplicates(
                        request.title(),
                        request.description(),
                        request.category(),
                        request.location()
                );

        return ResponseEntity.ok(
                new DuplicateCheckResponse(
                        !matches.isEmpty(),
                        matches,
                        matches.isEmpty()
                                ? "No similar complaints found."
                                : "Potentially similar complaints were found. Please review them."
                )
        );
    }

    @PostMapping
    public ResponseEntity<?> submitComplaint(
            @Valid @RequestBody ComplaintRequest request,
            Authentication authentication) {

        List<ComplaintService.DuplicateMatch> matches =
                complaintService.findPotentialDuplicates(
                        request.title(),
                        request.description(),
                        request.category(),
                        request.location()
                );

        if (!matches.isEmpty() && !request.allowSimilar()) {
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(new DuplicateCheckResponse(
                            true,
                            matches,
                            "Similar complaints exist. Review them or confirm that you want to submit anyway."
                    ));
        }

        Complaint complaint = complaintService.submitComplaint(
                authentication.getName(),
                request.title(),
                request.description(),
                request.category(),
                request.location(),
                request.originalLanguage(),
                request.latitude(),
                request.longitude()
        );

        DepartmentRecommendationService.Recommendation recommendation =
                recommendationService.recommend(
                        request.category(),
                        request.title(),
                        request.description()
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(toResponse(complaint, recommendation));
    }

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getMyComplaints(
            Authentication authentication) {

        List<ComplaintResponse> complaints =
                complaintService.getMyComplaints(authentication.getName())
                        .stream()
                        .map(complaint -> toResponse(
                                complaint,
                                recommendationService.recommend(
                                        complaint.getCategory(),
                                        complaint.getTitle(),
                                        complaint.getDescription()
                                )
                        ))
                        .toList();

        return ResponseEntity.ok(complaints);
    }

    private static ComplaintResponse toResponse(
            Complaint complaint,
            DepartmentRecommendationService.Recommendation recommendation) {

        return new ComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getOriginalLanguage(),
                complaint.getTranslatedTitle(),
                complaint.getTranslatedDescription(),
                complaint.getTranslationStatus(),
                complaint.getCategory(),
                complaint.getLocation(),
                complaint.getLatitude(),
                complaint.getLongitude(),
                complaint.getStatus(),
                complaint.getCreatedAt(),
                recommendation.departmentId(),
                recommendation.departmentName(),
                recommendation.matchScore(),
                recommendation.reason(),
                recommendation.alternativeDepartments(),
                recommendation.manualReviewRequired()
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
            String location,

            boolean allowSimilar,

            String originalLanguage,

            Double latitude,

            Double longitude
    ) {}

    public record DuplicateCheckResponse(
            boolean possibleDuplicatesFound,
            List<ComplaintService.DuplicateMatch> matches,
            String message
    ) {}

    public record ComplaintResponse(
            Long id,
            String title,
            String description,
            String originalLanguage,
            String translatedTitle,
            String translatedDescription,
            String translationStatus,
            String category,
            String location,
            Double latitude,
            Double longitude,
            Complaint.Status status,
            LocalDateTime createdAt,
            Long recommendedDepartmentId,
            String recommendedDepartmentName,
            int matchScore,
            String recommendationReason,
            List<DepartmentRecommendationService.DepartmentMatch> alternativeDepartments,
            boolean manualReviewRequired
    ) {}
}
