package com.civicflow.repository;

import com.civicflow.entity.ComplaintActivity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplaintActivityRepository
        extends JpaRepository<ComplaintActivity, Long> {

    List<ComplaintActivity> findByComplaintIdOrderByCreatedAtAsc(
            Long complaintId);
}
