
package com.civicflow.controller;

import com.civicflow.entity.Complaint;
import com.civicflow.repository.ComplaintRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/public/dashboard")
public class DashboardController {

    private final ComplaintRepository complaintRepository;

    public DashboardController(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    @GetMapping
    public DashboardResponse getDashboard() {

        long total = complaintRepository.count();

        long resolved = complaintRepository.countByStatus(
                Complaint.Status.RESOLVED
        );

        long pending =
                complaintRepository.countByStatus(Complaint.Status.SUBMITTED)
                + complaintRepository.countByStatus(Complaint.Status.UNDER_REVIEW)
                + complaintRepository.countByStatus(Complaint.Status.IN_PROGRESS);

        List<RecentComplaint> recent = complaintRepository
                .findTop5ByOrderByCreatedAtDesc()
                .stream()
                .map(complaint -> new RecentComplaint(
                        complaint.getId(),
                        complaint.getTitle(),
                        complaint.getCategory(),
                        complaint.getLocation(),
                        complaint.getStatus().name(),
                        complaint.getCreatedAt()
                ))
                .toList();

        return new DashboardResponse(total, resolved, pending, recent);
    }

    public record DashboardResponse(
            long total,
            long resolved,
            long pending,
            List<RecentComplaint> recent
    ) {}

    public record RecentComplaint(
            Long id,
            String title,
            String category,
            String location,
            String status,
            LocalDateTime createdAt
    ) {}
}
