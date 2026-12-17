
package com.civicflow.service;

import com.civicflow.entity.Complaint;
import com.civicflow.entity.User;
import com.civicflow.repository.ComplaintRepository;
import com.civicflow.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    public Complaint submitComplaint(
            String email,
            String title,
            String description,
            String category,
            String location) {

        User citizen = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Citizen not found"));

        if (citizen.getRole() != User.Role.CITIZEN) {
            throw new IllegalArgumentException(
                    "Only citizens can submit complaints");
        }

        Complaint complaint = new Complaint();
        complaint.setTitle(title);
        complaint.setDescription(description);
        complaint.setCategory(category);
        complaint.setLocation(location);
        complaint.setCitizen(citizen);
        complaint.setStatus(Complaint.Status.SUBMITTED);

        return complaintRepository.save(complaint);
    }

    public List<Complaint> getMyComplaints(String email) {

        User citizen = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Citizen not found"));

        return complaintRepository.findByCitizenId(citizen.getId());
    }
}
