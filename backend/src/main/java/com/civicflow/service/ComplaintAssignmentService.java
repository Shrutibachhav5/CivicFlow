
package com.civicflow.service;

import com.civicflow.entity.Complaint;
import com.civicflow.entity.Department;
import com.civicflow.entity.User;
import com.civicflow.repository.ComplaintRepository;
import com.civicflow.repository.DepartmentRepository;
import com.civicflow.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ComplaintAssignmentService {

    private final ComplaintRepository complaintRepository;
    private final DepartmentRepository departmentRepository;
    private final UserRepository userRepository;
    private final ComplaintActivityService activityService;
    private final NotificationService notificationService;

    public ComplaintAssignmentService(
            ComplaintRepository complaintRepository,
            DepartmentRepository departmentRepository,
            UserRepository userRepository,
            ComplaintActivityService activityService,
            NotificationService notificationService) {

        this.complaintRepository = complaintRepository;
        this.departmentRepository = departmentRepository;
        this.userRepository = userRepository;
        this.activityService = activityService;
        this.notificationService = notificationService;
    }

    @Transactional
    public Complaint assignComplaint(
            Long complaintId,
            Long departmentId,
            Long officerId,
            String adminEmail) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"));

        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Department not found"));

        User officer = userRepository.findById(officerId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Officer not found"));

        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Admin not found"));

        if (admin.getRole() != User.Role.ADMIN) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Admin access required");
        }

        if (officer.getRole() != User.Role.OFFICER) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not an officer");
        }

        complaint.setDepartment(department);
        complaint.setAssignedOfficer(officer);

        Complaint savedComplaint =
                complaintRepository.save(complaint);

        activityService.recordAssignment(savedComplaint, admin);

        notificationService.createNotification(
                savedComplaint.getCitizen(),
                "COMPLAINT_ASSIGNED",
                savedComplaint.getId(),
                department.getName(),
                savedComplaint.getStatus().name()
        );

        notificationService.createNotification(
                officer,
                "COMPLAINT_ASSIGNED",
                savedComplaint.getId(),
                department.getName(),
                savedComplaint.getStatus().name()
        );

        return savedComplaint;
    }
}
