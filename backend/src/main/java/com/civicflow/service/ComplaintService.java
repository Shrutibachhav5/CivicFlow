
package com.civicflow.service;

import com.civicflow.entity.Complaint;
import com.civicflow.entity.User;
import com.civicflow.repository.ComplaintRepository;
import com.civicflow.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ComplaintService {

    private static final int DUPLICATE_THRESHOLD = 55;

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final ComplaintActivityService activityService;
    private final NotificationService notificationService;
    private final TranslationService translationService;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            UserRepository userRepository,
            ComplaintActivityService activityService,
            NotificationService notificationService,
            TranslationService translationService) {

        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.activityService = activityService;
        this.notificationService = notificationService;
        this.translationService = translationService;
    }

    @Transactional
    public Complaint submitComplaint(
            String email,
            String title,
            String description,
            String category,
            String location,
            String originalLanguage,
            Double latitude,
            Double longitude) {

        User citizen = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Citizen not found"));

        if (citizen.getRole() != User.Role.CITIZEN) {
            throw new IllegalArgumentException(
                    "Only citizens can submit complaints");
        }

        String language = originalLanguage == null
                ? "en"
                : originalLanguage.trim().toLowerCase(Locale.ROOT);

        if (!Set.of("en", "mr", "hi").contains(language)) {
            throw new IllegalArgumentException(
                    "Unsupported complaint language");
        }

        if ((latitude == null) != (longitude == null)) {
            throw new IllegalArgumentException(
                    "Both latitude and longitude must be provided together");
        }

        if (latitude != null
                && (latitude < -90 || latitude > 90
                || longitude < -180 || longitude > 180)) {
            throw new IllegalArgumentException(
                    "Invalid map coordinates");
        }

        Complaint complaint = new Complaint();

        complaint.setTitle(title);
        complaint.setDescription(description);
        complaint.setCategory(category);
        complaint.setLocation(location);
        complaint.setLatitude(latitude);
        complaint.setLongitude(longitude);
        complaint.setOriginalLanguage(language);

        complaint.setTranslationStatus(
                language.equals("en") ? "NOT_REQUIRED" : "PENDING"
        );

        complaint.setCitizen(citizen);
        complaint.setStatus(Complaint.Status.SUBMITTED);

        Complaint savedComplaint =
                complaintRepository.save(complaint);

        activityService.recordSubmission(savedComplaint, citizen);

        notificationService.createNotification(
                citizen,
                "COMPLAINT_SUBMITTED",
                savedComplaint.getId(),
                null,
                savedComplaint.getStatus().name()
        );

        if (!language.equals("en")) {
            try {
                java.util.Map<String, String> translated =
                        translationService.translate(language, title, description);

                savedComplaint.setTranslatedTitle(
                        translated.get("translatedTitle"));
                savedComplaint.setTranslatedDescription(
                        translated.get("translatedDescription"));
                savedComplaint.setTranslationStatus("TRANSLATED");

            } catch (Exception exception) {
                savedComplaint.setTranslationStatus("FAILED");
                System.err.println("Complaint translation failed: "
                        + exception.getMessage());
            }

            savedComplaint = complaintRepository.save(savedComplaint);
        }

        return savedComplaint;
    }

    public List<DuplicateMatch> findPotentialDuplicates(
            String title,
            String description,
            String category,
            String location) {

        Set<String> submittedWords = getWords(title + " " + description);
        Set<String> submittedLocation = getWords(location);

        return complaintRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .filter(complaint ->
                        complaint.getStatus() != Complaint.Status.REJECTED)
                .filter(complaint ->
                        complaint.getCategory() != null
                        && complaint.getCategory().equalsIgnoreCase(category))
                .map(complaint -> {
                    Set<String> existingWords = getWords(
                            complaint.getTitle() + " "
                            + complaint.getDescription());

                    Set<String> existingLocation =
                            getWords(complaint.getLocation());

                    double locationSimilarity = similarity(
                            submittedLocation, existingLocation);

                    double textSimilarity = similarity(
                            submittedWords, existingWords);

                    int score = (int) Math.round(
                            20 + (30 * locationSimilarity)
                            + (50 * textSimilarity));

                    return new DuplicateMatch(
                            complaint.getId(),
                            complaint.getTitle(),
                            complaint.getCategory(),
                            complaint.getLocation(),
                            complaint.getStatus().name(),
                            score
                    );
                })
                .filter(match -> match.matchScore() >= DUPLICATE_THRESHOLD)
                .limit(5)
                .toList();
    }

    private Set<String> getWords(String text) {
        if (text == null || text.isBlank()) {
            return Set.of();
        }

        return Arrays.stream(
                        text.toLowerCase(Locale.ROOT)
                                .replaceAll("[^\\p{L}\\p{N}\\s]", " ")
                                .trim()
                                .split("\\s+"))
                .filter(word -> word.length() > 1)
                .collect(Collectors.toCollection(HashSet::new));
    }

    private double similarity(Set<String> first, Set<String> second) {
        if (first.isEmpty() || second.isEmpty()) {
            return 0.0;
        }

        Set<String> intersection = new HashSet<>(first);
        intersection.retainAll(second);

        Set<String> union = new HashSet<>(first);
        union.addAll(second);

        return (double) intersection.size() / union.size();
    }

    public List<Complaint> getMyComplaints(String email) {

        User citizen = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Citizen not found"));

        return complaintRepository.findByCitizenId(citizen.getId());
    }

    public record DuplicateMatch(
            Long id,
            String title,
            String category,
            String location,
            String status,
            int matchScore
    ) {}
}
