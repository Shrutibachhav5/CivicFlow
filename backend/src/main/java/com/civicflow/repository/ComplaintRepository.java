
package com.civicflow.repository;

import com.civicflow.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintRepository
        extends JpaRepository<Complaint, Long> {

    List<Complaint> findByCitizenId(Long citizenId);

    List<Complaint> findByAssignedOfficerId(Long officerId);

    long countByStatus(Complaint.Status status);

    List<Complaint> findTop5ByOrderByCreatedAtDesc();

    List<Complaint> findAllByOrderByCreatedAtDesc();
}
