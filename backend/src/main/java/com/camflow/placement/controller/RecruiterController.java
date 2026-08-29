package com.camflow.placement.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.placement.dto.RecruiterDashboardResponse;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.JobApplication;
import com.camflow.placement.model.PlacementDrive;
import com.camflow.placement.service.RecruiterService;
import com.camflow.profile.model.RecruiterProfile;
import com.camflow.profile.model.StudentProfile;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/recruiter")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('ROLE_RECRUITER')")
public class RecruiterController {

    private final RecruiterService recruiterService;
    private final UserRepository userRepository;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<RecruiterDashboardResponse>> getDashboard(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        RecruiterDashboardResponse response = recruiterService.getDashboardStats(user);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<RecruiterProfile>> getProfile(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        RecruiterProfile profile = recruiterService.getRecruiterProfile(user);
        return ResponseEntity.ok(ApiResponse.success(profile));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<RecruiterProfile>> updateProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody RecruiterProfile profileData) {
        User user = getUserFromPrincipal(principal);
        RecruiterProfile updated = recruiterService.updateRecruiterProfile(user, profileData);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", updated));
    }

    @GetMapping("/jobs")
    public ResponseEntity<ApiResponse<List<Job>>> getJobs(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<Job> jobs = recruiterService.getJobs(user);
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    @GetMapping("/jobs/{jobId}")
    public ResponseEntity<ApiResponse<Job>> getJobById(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String jobId) {
        User user = getUserFromPrincipal(principal);
        Job job = recruiterService.getJobById(user, jobId);
        return ResponseEntity.ok(ApiResponse.success(job));
    }

    @GetMapping("/applications")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getApplications(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam(required = false) String jobId,
            @RequestParam(required = false) String stage) {
        User user = getUserFromPrincipal(principal);
        List<Map<String, Object>> applications = recruiterService.getApplications(user, jobId, stage);
        return ResponseEntity.ok(ApiResponse.success(applications));
    }

    @GetMapping("/applications/{applicationId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getApplicationDetails(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String applicationId) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> details = recruiterService.getApplicationDetails(user, applicationId);
        return ResponseEntity.ok(ApiResponse.success(details));
    }

    @PutMapping("/applications/{applicationId}/status")
    public ResponseEntity<ApiResponse<JobApplication>> updateApplicationStatus(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String applicationId,
            @RequestBody Map<String, String> statusBody) {
        User user = getUserFromPrincipal(principal);
        String stageStr = statusBody.get("status");
        if (stageStr == null) {
            stageStr = statusBody.get("stage");
        }
        JobApplication updated = recruiterService.updateApplicationStatus(user, applicationId, stageStr);
        return ResponseEntity.ok(ApiResponse.success("Application status updated successfully", updated));
    }

    @GetMapping("/candidates")
    public ResponseEntity<ApiResponse<List<StudentProfile>>> getCandidates(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<StudentProfile> candidates = recruiterService.getCandidates(user);
        return ResponseEntity.ok(ApiResponse.success(candidates));
    }

    @GetMapping("/candidates/{studentId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getCandidateById(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String studentId) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> candidate = recruiterService.getCandidateById(user, studentId);
        return ResponseEntity.ok(ApiResponse.success(candidate));
    }

    @GetMapping("/drives")
    public ResponseEntity<ApiResponse<List<PlacementDrive>>> getDrives(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<PlacementDrive> drives = recruiterService.getDrives(user);
        return ResponseEntity.ok(ApiResponse.success(drives));
    }

    @GetMapping("/drives/{driveId}")
    public ResponseEntity<ApiResponse<PlacementDrive>> getDriveById(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String driveId) {
        User user = getUserFromPrincipal(principal);
        PlacementDrive drive = recruiterService.getDriveById(user, driveId);
        return ResponseEntity.ok(ApiResponse.success(drive));
    }

    @GetMapping("/reports")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getReports(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> reports = recruiterService.getRecruiterReports(user);
        return ResponseEntity.ok(ApiResponse.success(reports));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }
}
