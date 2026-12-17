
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

    public ComplaintAssignmentService(
            ComplaintRepository complaintRepository,
            DepartmentRepository departmentRepository,
            UserRepository userRepository) {

        this.complaintRepository = complaintRepository;
        this.departmentRepository = departmentRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public Complaint assignComplaint(
            Long complaintId,
            Long departmentId,
            Long officerId) {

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

        if (officer.getRole() != User.Role.OFFICER) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not an officer");
        }

        complaint.setDepartment(department);
        complaint.setAssignedOfficer(officer);

        return complaintRepository.save(complaint);
    }
}
