
package com.civicflow.service;

import com.civicflow.entity.Complaint;
import com.civicflow.repository.ComplaintRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OfficerComplaintService {

    private final ComplaintRepository complaintRepository;

    public OfficerComplaintService(
            ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public Complaint updateComplaintStatus(
            Long complaintId,
            Complaint.Status status) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Complaint not found"));

        complaint.setStatus(status);

        return complaintRepository.save(complaint);
    }
}
