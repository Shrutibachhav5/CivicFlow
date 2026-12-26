
package com.civicflow.service;

import com.civicflow.entity.Complaint;
import com.civicflow.entity.ComplaintActivity;
import com.civicflow.entity.User;
import com.civicflow.repository.ComplaintActivityRepository;
import com.civicflow.repository.ComplaintRepository;
import com.civicflow.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ComplaintActivityService {

    private final ComplaintActivityRepository activityRepository;
    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintActivityService(
            ComplaintActivityRepository activityRepository,
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.activityRepository = activityRepository;
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public void recordSubmission(Complaint complaint, User citizen) {

        ComplaintActivity activity = new ComplaintActivity();

        activity.setComplaint(complaint);
        activity.setActivityType(
                ComplaintActivity.ActivityType.SUBMITTED);
        activity.setNewStatus(complaint.getStatus().name());
        activity.setActorName(citizen.getFullName());
        activity.setActorRole(citizen.getRole().name());
        activity.setNote("Complaint submitted successfully.");

        activityRepository.save(activity);
    }

    @Transactional
    public void recordAssignment(
            Complaint complaint,
            User admin) {

        ComplaintActivity activity = new ComplaintActivity();

        activity.setComplaint(complaint);
        activity.setActivityType(
                ComplaintActivity.ActivityType.ASSIGNED);

        activity.setPreviousStatus(complaint.getStatus().name());
        activity.setNewStatus(complaint.getStatus().name());

        activity.setActorName(admin.getFullName());
        activity.setActorRole(admin.getRole().name());

        activity.setDepartmentName(
                complaint.getDepartment().getName());

        activity.setOfficerName(
                complaint.getAssignedOfficer().getFullName());

        activity.setNote(
                "Complaint assigned to "
                + complaint.getAssignedOfficer().getFullName()
                + " in "
                + complaint.getDepartment().getName()
                + ".");

        activityRepository.save(activity);
    }

    @Transactional
    public void recordStatusChange(
            Complaint complaint,
            User officer,
            Complaint.Status previousStatus,
            Complaint.Status newStatus) {

        ComplaintActivity activity = new ComplaintActivity();

        activity.setComplaint(complaint);
        activity.setActivityType(
                ComplaintActivity.ActivityType.STATUS_CHANGED);

        activity.setPreviousStatus(previousStatus.name());
        activity.setNewStatus(newStatus.name());

        activity.setActorName(officer.getFullName());
        activity.setActorRole(officer.getRole().name());

        activity.setDepartmentName(
                complaint.getDepartment() == null
                        ? null
                        : complaint.getDepartment().getName());

        activity.setOfficerName(officer.getFullName());

        String note =
                "Complaint status changed from "
                + previousStatus.name()
                + " to "
                + newStatus.name()
                + ".";

        // Include resolution remarks in the citizen's timeline.
        if (newStatus == Complaint.Status.RESOLVED) {

            String remarks = complaint.getResolutionRemarks();

            if (remarks != null && !remarks.isBlank()) {
                note += " Resolution remarks: " + remarks.trim();
            }
        }

        activity.setNote(note);

        activityRepository.save(activity);
    }

    @Transactional(readOnly = true)
    public List<ActivityResponse> getCitizenHistory(
            Long complaintId,
            String citizenEmail) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"));

        if (!complaint.getCitizen().getEmail()
                .equalsIgnoreCase(citizenEmail)) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Complaint not found");
        }

        return activityRepository
                .findByComplaintIdOrderByCreatedAtAsc(complaintId)
                .stream()
                .map(activity -> new ActivityResponse(
                        activity.getId(),
                        activity.getActivityType().name(),
                        activity.getPreviousStatus(),
                        activity.getNewStatus(),
                        activity.getActorName(),
                        activity.getActorRole(),
                        activity.getDepartmentName(),
                        activity.getOfficerName(),
                        activity.getNote(),
                        activity.getCreatedAt()
                ))
                .toList();
    }

    public record ActivityResponse(
            Long id,
            String activityType,
            String previousStatus,
            String newStatus,
            String actorName,
            String actorRole,
            String departmentName,
            String officerName,
            String note,
            java.time.LocalDateTime createdAt
    ) {}
}
