package com.camflow.placement.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.placement.model.JobApplication;
import com.camflow.placement.repository.JobApplicationRepository;
import com.camflow.placement.repository.JobRepository;
import com.camflow.profile.model.StudentProfile;
import com.camflow.profile.repository.StudentProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class JobApplicationController {

    private final JobApplicationRepository applicationRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    private final com.camflow.notification.repository.NotificationRepository notificationRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<JobApplication>>> getApplications(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        if (user.getRole() != UserRole.ORG_ADMIN && user.getRole() != UserRole.ORG_MANAGER && user.getRole() != UserRole.ORG_MEMBER) {
            throw new AccessDeniedException("Only ORG_ADMIN, ORG_MANAGER, or ORG_MEMBER can access candidate applications.");
        }
        List<JobApplication> apps = applicationRepository.findByOrganizationId(user.getOrganizationId());
        return ResponseEntity.ok(ApiResponse.success(apps));
    }

    @PutMapping("/{id}/stage")
    public ResponseEntity<ApiResponse<JobApplication>> updateStage(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        User user = getUserFromPrincipal(principal);
        if (user.getRole() != UserRole.ORG_ADMIN && user.getRole() != UserRole.ORG_MANAGER && user.getRole() != UserRole.ORG_MEMBER) {
            throw new AccessDeniedException("Only authorized personnel can update application stages.");
        }

        JobApplication app = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found: " + id));

        if (user.getOrganizationId() != null && app.getOrganizationId() != null &&
            !user.getOrganizationId().equals(app.getOrganizationId())) {
            throw new AccessDeniedException("Application does not belong to your organization.");
        }

        String newStage = body.get("stage");
        if (newStage != null && !newStage.isBlank()) {
            app.setStage(newStage);
            app.setUpdatedAt(Instant.now());
            applicationRepository.save(app);

            // Real-time Notification to Student
            if (app.getStudentId() != null) {
                com.camflow.notification.model.Notification studentNotif = com.camflow.notification.model.Notification.builder()
                        .organizationId(app.getOrganizationId())
                        .targetUserId(app.getUserId() != null ? app.getUserId() : app.getStudentId())
                        .targetRole("STUDENT")
                        .title("Application Status Update")
                        .message("Your application for '" + app.getJobTitle() + "' at " + app.getCompanyName() + " has been updated to: " + newStage)
                        .category("APPLICATION_STATUS")
                        .read(false)
                        .createdAt(Instant.now())
                        .build();
                notificationRepository.save(studentNotif);
            }
        }

        return ResponseEntity.ok(ApiResponse.success("Application stage updated successfully", app));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }
}
