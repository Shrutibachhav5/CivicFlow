package com.civicflow.controller;

import com.civicflow.service.ComplaintActivityService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/citizen/complaints")
public class ComplaintActivityController {

    private final ComplaintActivityService activityService;

    public ComplaintActivityController(
            ComplaintActivityService activityService) {
        this.activityService = activityService;
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<ComplaintActivityService.ActivityResponse>>
            getComplaintHistory(
                    @PathVariable Long id,
                    Principal principal) {

        return ResponseEntity.ok(
                activityService.getCitizenHistory(
                        id,
                        principal.getName())
        );
    }
}