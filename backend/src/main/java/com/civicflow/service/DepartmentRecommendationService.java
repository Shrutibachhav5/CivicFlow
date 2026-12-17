
package com.civicflow.service;

import com.civicflow.entity.Department;
import com.civicflow.repository.DepartmentRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class DepartmentRecommendationService {

    private final DepartmentRepository departmentRepository;

    private static final Map<String, List<String>> KEYWORDS =
            new LinkedHashMap<>();

    static {
        KEYWORDS.put("Sanitation", List.of(
                "garbage", "waste", "rubbish", "dustbin",
                "cleaning", "drain", "sewage", "dirty",
                "smell", "litter", "overflowing bin"
        ));

        KEYWORDS.put("Roads", List.of(
                "road", "pothole", "footpath", "street",
                "traffic", "bridge", "construction",
                "damaged road", "broken road"
        ));

        KEYWORDS.put("Water Supply", List.of(
                "water", "pipeline", "leakage", "tap",
                "no supply", "drinking water",
                "water shortage", "water leak"
        ));

        KEYWORDS.put("Electricity", List.of(
                "electricity", "power", "streetlight",
                "light", "electric pole", "wire",
                "blackout", "transformer", "power cut"
        ));

        KEYWORDS.put("Public Health", List.of(
                "hospital", "health", "mosquito",
                "disease", "fever", "medical",
                "public health", "epidemic"
        ));
    }

    public DepartmentRecommendationService(
            DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    public Recommendation recommend(
            String category,
            String title,
            String description) {

        String text = normalize(
                (category == null ? "" : category) + " " +
                (title == null ? "" : title) + " " +
                (description == null ? "" : description)
        );

        List<DepartmentMatch> matches = new ArrayList<>();

        for (Map.Entry<String, List<String>> entry
                : KEYWORDS.entrySet()) {

            List<String> matchedKeywords = entry.getValue()
                    .stream()
                    .filter(keyword ->
                            containsPhrase(text, normalize(keyword)))
                    .collect(Collectors.toList());

            if (matchedKeywords.isEmpty()) {
                continue;
            }

            Optional<Department> department =
                    departmentRepository.findByNameIgnoreCase(
                            entry.getKey());

            if (department.isEmpty()) {
                continue;
            }

            int score = Math.min(
                    matchedKeywords.size() * 10, 100);

            matches.add(new DepartmentMatch(
                    department.get().getId(),
                    department.get().getName(),
                    score,
                    matchedKeywords
            ));
        }

        matches.sort(
                Comparator.comparingInt(DepartmentMatch::matchScore)
                        .reversed()
        );

        if (matches.isEmpty()) {
            return new Recommendation(
                    null,
                    null,
                    0,
                    "No strong keyword match found. Manual admin review required.",
                    List.of(),
                    true
            );
        }

        DepartmentMatch best = matches.get(0);

        boolean manualReviewRequired = best.matchScore() < 20;

        String reason = "Matched complaint keywords: "
                + String.join(", ", best.matchedKeywords());

        if (manualReviewRequired) {
            reason += ". This is a weak match; manual review is recommended.";
        }

        List<DepartmentMatch> alternatives = matches.stream()
                .skip(1)
                .collect(Collectors.toList());

        return new Recommendation(
                best.departmentId(),
                best.departmentName(),
                best.matchScore(),
                reason,
                alternatives,
                manualReviewRequired
        );
    }

    private static String normalize(String text) {
        return text.toLowerCase(Locale.ROOT)
                .replaceAll("[^\\p{L}\\p{N}]+", " ")
                .trim()
                .replaceAll("\\s+", " ");
    }

    private static boolean containsPhrase(
            String text, String phrase) {

        return (" " + text + " ")
                .contains(" " + phrase + " ");
    }

    public record DepartmentMatch(
            Long departmentId,
            String departmentName,
            int matchScore,
            List<String> matchedKeywords
    ) {}

    public record Recommendation(
            Long departmentId,
            String departmentName,
            int matchScore,
            String reason,
            List<DepartmentMatch> alternativeDepartments,
            boolean manualReviewRequired
    ) {}
}
