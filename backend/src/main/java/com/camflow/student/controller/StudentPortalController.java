package com.camflow.student.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.dto.ProfileCompletionResult;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.notification.model.Notification;
import com.camflow.notification.repository.NotificationRepository;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.JobApplication;
import com.camflow.placement.repository.JobApplicationRepository;
import com.camflow.placement.repository.JobRepository;
import com.camflow.profile.model.ResumeItem;
import com.camflow.profile.model.StudentProfile;
import com.camflow.profile.repository.StudentProfileRepository;
import com.camflow.profile.service.ProfileCompletionEngine;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/student")
@PreAuthorize("hasAuthority('STUDENT')")
@RequiredArgsConstructor
public class StudentPortalController {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final JobRepository jobRepository;
    private final JobApplicationRepository applicationRepository;
    private final NotificationRepository notificationRepository;
    private final com.camflow.placement.repository.PlacementDriveRepository driveRepository;
    private final ProfileCompletionEngine completionEngine;
    private final com.camflow.placement.service.JobEligibilityService eligibilityService;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StudentDashboardDto {
        private ProfileCompletionResult profileCompletion;
        private long totalEligibleJobs;
        private long totalAppliedJobs;
        private long shortlistedCount;
        private long interviewCount;
        private long selectedCount;
        private long placedCount;
        private List<Job> recommendedJobs;
        private List<JobApplication> recentApplications;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PlacementStatusDto {
        private String status; // PLACED, IN_PROCESS, NOT_PLACED
        private String companyName;
        private String jobTitle;
        private Double ctcLpa;
        private Instant placedAt;
        private List<JobApplication> activeApplications;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ApplyJobRequest {
        private String resumeId;
        private String resumeLink;
        private String portfolioReference;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<StudentDashboardDto>> getDashboard(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        ProfileCompletionResult completion = completionEngine.calculateStudentCompletion(profile);

        List<Job> allOrgJobs = jobRepository.findByOrganizationId(user.getOrganizationId());
        if (allOrgJobs.isEmpty()) {
            allOrgJobs = jobRepository.findAll();
        }

        List<JobApplication> studentApps = applicationRepository.findByStudentId(profile.getId());
        if (studentApps.isEmpty()) {
            studentApps = applicationRepository.findAll().stream()
                    .filter(a -> profile.getId().equals(a.getStudentId()) || user.getId().equals(a.getUserId()))
                    .collect(Collectors.toList());
        }

        long appliedCount = studentApps.size();
        long shortlistedCount = studentApps.stream().filter(a -> "SHORTLISTED".equalsIgnoreCase(a.getStage())).count();
        long interviewCount = studentApps.stream().filter(a -> "INTERVIEW_SCHEDULED".equalsIgnoreCase(a.getStage()) || "INTERVIEW".equalsIgnoreCase(a.getStage())).count();
        long selectedCount = studentApps.stream().filter(a -> "SELECTED".equalsIgnoreCase(a.getStage()) || "OFFER_ISSUED".equalsIgnoreCase(a.getStage())).count();
        long placedCount = studentApps.stream().filter(a -> "OFFER_ISSUED".equalsIgnoreCase(a.getStage())).count();

        // Eligible jobs filter
        List<Job> eligibleJobs = allOrgJobs.stream()
                .filter(j -> !"CLOSED".equalsIgnoreCase(j.getStatus()) && !"DRAFT".equalsIgnoreCase(j.getStatus()))
                .filter(j -> eligibilityService.checkEligibility(profile, user, j).isEligible())
                .collect(Collectors.toList());

        List<Job> recommended = eligibleJobs.stream().limit(5).collect(Collectors.toList());

        StudentDashboardDto dto = StudentDashboardDto.builder()
                .profileCompletion(completion)
                .totalEligibleJobs(eligibleJobs.size())
                .totalAppliedJobs(appliedCount)
                .shortlistedCount(shortlistedCount)
                .interviewCount(interviewCount)
                .selectedCount(selectedCount)
                .placedCount(placedCount)
                .recommendedJobs(recommended)
                .recentApplications(studentApps.stream().limit(5).collect(Collectors.toList()))
                .build();

        return ResponseEntity.ok(ApiResponse.success(dto));
    }

    @GetMapping("/jobs")
    public ResponseEntity<ApiResponse<List<Job>>> getCampusJobs(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        List<Job> jobs = jobRepository.findByOrganizationId(user.getOrganizationId());
        if (jobs.isEmpty()) {
            jobs = jobRepository.findAll();
        }
        List<Job> activeJobs = jobs.stream()
                .filter(j -> !"CLOSED".equalsIgnoreCase(j.getStatus()) && !"DRAFT".equalsIgnoreCase(j.getStatus()))
                .filter(j -> eligibilityService.checkEligibility(profile, user, j).isEligible())
                .collect(Collectors.toList());
        return ResponseEntity.ok(ApiResponse.success(activeJobs));
    }

    @GetMapping("/jobs/{jobId}")
    public ResponseEntity<ApiResponse<Job>> getJobById(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String jobId) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job posting not found: " + jobId));
        return ResponseEntity.ok(ApiResponse.success(job));
    }

    @GetMapping("/jobs/{jobId}/eligibility")
    public ResponseEntity<ApiResponse<com.camflow.placement.service.JobEligibilityService.EligibilityResult>> checkJobEligibility(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String jobId) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job posting not found: " + jobId));

        com.camflow.placement.service.JobEligibilityService.EligibilityResult result = eligibilityService.checkEligibility(profile, user, job);
        return ResponseEntity.ok(ApiResponse.success(result));
    }

    @GetMapping("/recommended-jobs")
    public ResponseEntity<ApiResponse<List<Job>>> getRecommendedJobs(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        List<Job> jobs = jobRepository.findByOrganizationId(user.getOrganizationId());
        if (jobs.isEmpty()) jobs = jobRepository.findAll();

        List<Job> recommended = jobs.stream()
                .filter(j -> !"CLOSED".equalsIgnoreCase(j.getStatus()) && !"DRAFT".equalsIgnoreCase(j.getStatus()))
                .filter(j -> eligibilityService.checkEligibility(profile, user, j).isEligible())
                .sorted((j1, j2) -> Double.compare(j2.getCtcLpa() != null ? j2.getCtcLpa() : 0.0, j1.getCtcLpa() != null ? j1.getCtcLpa() : 0.0))
                .collect(Collectors.toList());

        return ResponseEntity.ok(ApiResponse.success(recommended));
    }

    @PostMapping("/jobs/{jobId}/apply")
    public ResponseEntity<ApiResponse<JobApplication>> applyForJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String jobId,
            @RequestBody(required = false) ApplyJobRequest request) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job posting not found: " + jobId));

        // Strict Server-Side Eligibility & Authorization Check
        com.camflow.placement.service.JobEligibilityService.EligibilityResult eligibility = eligibilityService.checkEligibility(profile, user, job);
        if (!eligibility.isEligible()) {
            throw new AccessDeniedException("Application denied. Reason: " + String.join("; ", eligibility.getReasons()));
        }

        // Idempotency check: studentId + jobId
        Optional<JobApplication> existingApp = applicationRepository.findAll().stream()
                .filter(a -> jobId.equals(a.getJobId()) && (profile.getId().equals(a.getStudentId()) || user.getId().equals(a.getUserId())))
                .findFirst();

        if (existingApp.isPresent()) {
            return ResponseEntity.ok(ApiResponse.success("Already applied to this job posting", existingApp.get()));
        }

        String chosenResumeLink = (request != null && request.getResumeLink() != null) ? request.getResumeLink() : profile.getResumeLink();

        JobApplication app = JobApplication.builder()
                .organizationId(user.getOrganizationId() != null ? user.getOrganizationId() : job.getOrganizationId())
                .jobId(job.getId())
                .companyId(job.getCompanyId())
                .companyName(job.getCompanyName())
                .jobTitle(job.getJobTitle())
                .studentId(profile.getId())
                .userId(user.getId())
                .studentName(profile.getName() != null ? profile.getName() : user.getEmail())
                .rollNumber(profile.getRollNumber())
                .department(profile.getDepartment())
                .cgpa(profile.getUgCgpa())
                .email(user.getEmail())
                .mobileNumber(profile.getMobileNumber())
                .resumeLink(chosenResumeLink)
                .atsScore(calculateAtsScore(profile, job))
                .stage("APPLIED")
                .appliedAt(Instant.now())
                .updatedAt(Instant.now())
                .build();

        JobApplication saved = applicationRepository.save(app);

        // Notify Admin & Manager
        Notification notif = Notification.builder()
                .organizationId(saved.getOrganizationId())
                .targetRole("ORG_MANAGER")
                .title("New Job Application")
                .message("Student " + saved.getStudentName() + " applied for " + saved.getJobTitle() + " at " + saved.getCompanyName())
                .category("PLACEMENT")
                .read(false)
                .createdAt(Instant.now())
                .build();
        notificationRepository.save(notif);

        return ResponseEntity.ok(ApiResponse.success("Applied successfully for job: " + job.getJobTitle(), saved));
    }

    @GetMapping("/applications")
    public ResponseEntity<ApiResponse<List<JobApplication>>> getMyApplications(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        List<JobApplication> apps = applicationRepository.findByStudentId(profile.getId());
        if (apps.isEmpty()) {
            apps = applicationRepository.findAll().stream()
                    .filter(a -> profile.getId().equals(a.getStudentId()) || user.getId().equals(a.getUserId()))
                    .collect(Collectors.toList());
        }
        return ResponseEntity.ok(ApiResponse.success(apps));
    }

    @GetMapping("/applications/{applicationId}")
    public ResponseEntity<ApiResponse<JobApplication>> getApplicationById(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String applicationId) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        JobApplication app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found: " + applicationId));

        // Enforce IDOR protection: app must belong to student
        if (!profile.getId().equals(app.getStudentId()) && !user.getId().equals(app.getUserId())) {
            throw new AccessDeniedException("Unauthorized access to application: " + applicationId);
        }

        return ResponseEntity.ok(ApiResponse.success(app));
    }

    @PostMapping("/applications/{applicationId}/withdraw")
    public ResponseEntity<ApiResponse<JobApplication>> withdrawApplication(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String applicationId) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        JobApplication app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found: " + applicationId));

        if (!profile.getId().equals(app.getStudentId()) && !user.getId().equals(app.getUserId())) {
            throw new AccessDeniedException("Unauthorized access to application: " + applicationId);
        }

        app.setStage("WITHDRAWN");
        app.setUpdatedAt(Instant.now());
        JobApplication updated = applicationRepository.save(app);

        return ResponseEntity.ok(ApiResponse.success("Application withdrawn successfully", updated));
    }

    // Saved Jobs Management
    @GetMapping("/saved-jobs")
    public ResponseEntity<ApiResponse<List<Job>>> getSavedJobs(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        List<String> savedIds = profile.getSavedJobIds() != null ? profile.getSavedJobIds() : Collections.emptyList();
        if (savedIds.isEmpty()) {
            return ResponseEntity.ok(ApiResponse.success(Collections.emptyList()));
        }

        List<Job> savedJobs = jobRepository.findAllById(savedIds);
        return ResponseEntity.ok(ApiResponse.success(savedJobs));
    }

    @PostMapping("/saved-jobs/{jobId}")
    public ResponseEntity<ApiResponse<StudentProfile>> saveJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String jobId) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        if (profile.getSavedJobIds() == null) {
            profile.setSavedJobIds(new ArrayList<>());
        }
        if (!profile.getSavedJobIds().contains(jobId)) {
            profile.getSavedJobIds().add(jobId);
            profile = studentProfileRepository.save(profile);
        }

        return ResponseEntity.ok(ApiResponse.success("Job saved successfully", profile));
    }

    @DeleteMapping("/saved-jobs/{jobId}")
    public ResponseEntity<ApiResponse<StudentProfile>> unsaveJob(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String jobId) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        if (profile.getSavedJobIds() != null) {
            profile.getSavedJobIds().remove(jobId);
            profile = studentProfileRepository.save(profile);
        }

        return ResponseEntity.ok(ApiResponse.success("Job unsaved successfully", profile));
    }

    // Skills Management
    @GetMapping("/skills")
    public ResponseEntity<ApiResponse<List<String>>> getSkills(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);
        return ResponseEntity.ok(ApiResponse.success(profile.getSkills() != null ? profile.getSkills() : Collections.emptyList()));
    }

    @PutMapping("/skills")
    public ResponseEntity<ApiResponse<StudentProfile>> updateSkills(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody List<String> skills) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        profile.setSkills(skills);
        StudentProfile saved = studentProfileRepository.save(profile);
        return ResponseEntity.ok(ApiResponse.success("Skills updated successfully", saved));
    }

    // Drives
    @GetMapping("/drives")
    public ResponseEntity<ApiResponse<List<com.camflow.placement.model.PlacementDrive>>> getStudentDrives(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<com.camflow.placement.model.PlacementDrive> drives = driveRepository.findByOrganizationId(user.getOrganizationId());
        if (drives.isEmpty()) {
            drives = driveRepository.findAll();
        }
        return ResponseEntity.ok(ApiResponse.success(drives));
    }

    // Placement Status
    @GetMapping("/placement-status")
    public ResponseEntity<ApiResponse<PlacementStatusDto>> getPlacementStatus(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        List<JobApplication> apps = applicationRepository.findByStudentId(profile.getId());
        if (apps.isEmpty()) {
            apps = applicationRepository.findAll().stream()
                    .filter(a -> profile.getId().equals(a.getStudentId()) || user.getId().equals(a.getUserId()))
                    .collect(Collectors.toList());
        }

        Optional<JobApplication> offerApp = apps.stream()
                .filter(a -> "OFFER_ISSUED".equalsIgnoreCase(a.getStage()) || "SELECTED".equalsIgnoreCase(a.getStage()))
                .findFirst();

        PlacementStatusDto dto;
        if (offerApp.isPresent()) {
            JobApplication app = offerApp.get();
            Job job = jobRepository.findById(app.getJobId()).orElse(null);
            dto = PlacementStatusDto.builder()
                    .status("PLACED")
                    .companyName(app.getCompanyName())
                    .jobTitle(app.getJobTitle())
                    .ctcLpa(job != null ? job.getCtcLpa() : 0.0)
                    .placedAt(app.getUpdatedAt())
                    .activeApplications(apps)
                    .build();
        } else if (!apps.isEmpty()) {
            dto = PlacementStatusDto.builder()
                    .status("IN_PROCESS")
                    .activeApplications(apps)
                    .build();
        } else {
            dto = PlacementStatusDto.builder()
                    .status("NOT_PLACED")
                    .activeApplications(Collections.emptyList())
                    .build();
        }

        return ResponseEntity.ok(ApiResponse.success(dto));
    }

    // Notifications
    @GetMapping("/notifications")
    public ResponseEntity<ApiResponse<List<Notification>>> getNotifications(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<Notification> userNotifs = notificationRepository.findByOrganizationIdAndTargetUserIdOrderByCreatedAtDesc(
                user.getOrganizationId() != null ? user.getOrganizationId() : "", user.getId());
        List<Notification> roleNotifs = notificationRepository.findByOrganizationIdAndTargetRoleOrderByCreatedAtDesc(
                user.getOrganizationId() != null ? user.getOrganizationId() : "", "STUDENT");

        List<Notification> all = new ArrayList<>(userNotifs);
        for (Notification n : roleNotifs) {
            if (all.stream().noneMatch(x -> x.getId() != null && x.getId().equals(n.getId()))) {
                all.add(n);
            }
        }
        all.sort((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()));

        return ResponseEntity.ok(ApiResponse.success(all));
    }

    @PutMapping("/notifications/{id}/read")
    public ResponseEntity<ApiResponse<Void>> markNotificationRead(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id) {
        notificationRepository.findById(id).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
        return ResponseEntity.ok(ApiResponse.success(null));
    }

    // Resumes management
    @PostMapping("/resumes")
    public ResponseEntity<ApiResponse<StudentProfile>> addResume(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody ResumeItem resumeItem) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        if (profile.getResumes() == null) {
            profile.setResumes(new ArrayList<>());
        }

        if (resumeItem.getId() == null || resumeItem.getId().isBlank()) {
            resumeItem.setId(UUID.randomUUID().toString());
        }
        resumeItem.setCreatedAt(Instant.now());

        // If marked default, unmark others
        if (resumeItem.isDefault()) {
            profile.getResumes().forEach(r -> r.setDefault(false));
            profile.setResumeLink(resumeItem.getUrl());
        } else if (profile.getResumes().isEmpty()) {
            resumeItem.setDefault(true);
            profile.setResumeLink(resumeItem.getUrl());
        }

        profile.getResumes().add(resumeItem);
        StudentProfile saved = studentProfileRepository.save(profile);

        return ResponseEntity.ok(ApiResponse.success("Resume added successfully", saved));
    }

    @DeleteMapping("/resumes/{resumeId}")
    public ResponseEntity<ApiResponse<StudentProfile>> deleteResume(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String resumeId) {
        User user = getUserFromPrincipal(principal);
        StudentProfile profile = getOrCreateStudentProfile(user);

        if (profile.getResumes() != null) {
            profile.getResumes().removeIf(r -> resumeId.equals(r.getId()));
            StudentProfile saved = studentProfileRepository.save(profile);
            return ResponseEntity.ok(ApiResponse.success("Resume removed", saved));
        }

        return ResponseEntity.ok(ApiResponse.success("Resume not found", profile));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }

    private StudentProfile getOrCreateStudentProfile(User user) {
        return studentProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    StudentProfile p = StudentProfile.builder()
                            .userId(user.getId())
                            .organizationId(user.getOrganizationId())
                            .email(user.getEmail())
                            .build();
                    return studentProfileRepository.save(p);
                });
    }

    private int calculateAtsScore(StudentProfile profile, Job job) {
        int score = 70;
        if (profile.getUgCgpa() != null && profile.getUgCgpa() >= 8.0) score += 10;
        if (profile.getSslcPercentage() != null && profile.getSslcPercentage() >= 80.0) score += 10;
        if (profile.getSkills() != null && !profile.getSkills().isEmpty()) score += 10;
        return Math.min(score, 98);
    }
}

