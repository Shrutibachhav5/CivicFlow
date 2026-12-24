
package com.civicflow.service;

import com.civicflow.entity.Complaint;
import com.civicflow.entity.User;
import com.civicflow.repository.ComplaintRepository;
import com.civicflow.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class OfficerComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final ComplaintActivityService activityService;
    private final NotificationService notificationService;

    public OfficerComplaintService(
            ComplaintRepository complaintRepository,
            UserRepository userRepository,
            ComplaintActivityService activityService,
            NotificationService notificationService) {

        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.activityService = activityService;
        this.notificationService = notificationService;
    }

    private User getOfficer(String email) {

        User officer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Officer not found"));

        if (officer.getRole() != User.Role.OFFICER) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "Officer access required");
        }

        return officer;
    }

    @Transactional(readOnly = true)
    public List<Complaint> getAssignedComplaints(String email) {

        User officer = getOfficer(email);

        return complaintRepository.findByAssignedOfficerId(
                officer.getId());
    }

    @Transactional
    public Complaint updateComplaintStatus(
            Long complaintId,
            String email,
            Complaint.Status status) {

        User officer = getOfficer(email);

        if (status == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Status is required");
        }

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Complaint not found"));

        if (complaint.getAssignedOfficer() == null ||
                !complaint.getAssignedOfficer().getId()
                        .equals(officer.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "This complaint is not assigned to you");
        }

        Complaint.Status previousStatus = complaint.getStatus();

        if (previousStatus == status) {
            return complaint;
        }

        complaint.setStatus(status);

        Complaint savedComplaint =
                complaintRepository.save(complaint);

        activityService.recordStatusChange(
                savedComplaint,
                officer,
                previousStatus,
                status);

        notificationService.createNotification(
                savedComplaint.getCitizen(),
                "STATUS_CHANGED",
                savedComplaint.getId(),
                savedComplaint.getDepartment() != null
                        ? savedComplaint.getDepartment().getName()
                        : null,
                status.name()
        );

        return savedComplaint;
    }
}
