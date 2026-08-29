package com.camflow.organization.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.placement.model.Company;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.JobApplication;
import com.camflow.placement.model.PlacementDrive;
import com.camflow.placement.repository.CompanyRepository;
import com.camflow.placement.repository.JobApplicationRepository;
import com.camflow.placement.repository.JobRepository;
import com.camflow.placement.repository.PlacementDriveRepository;
import com.camflow.placement.service.CompanyService;
import com.camflow.placement.service.JobService;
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
import java.util.List;
import java.util.stream.Collectors;

import com.camflow.profile.model.StudentProfile;
import com.camflow.profile.repository.StudentProfileRepository;

@RestController
@RequestMapping("/api/org-member")
@PreAuthorize("hasAnyAuthority('ORG_MEMBER', 'ORG_MANAGER', 'ORG_ADMIN')")
@RequiredArgsConstructor
public class OrgMemberController {

    private final JobService jobService;
    private final JobRepository jobRepository;
    private final CompanyService companyService;
    private final CompanyRepository companyRepository;
    private final JobApplicationRepository applicationRepository;
    private final PlacementDriveRepository driveRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MemberDashboardDto {
        private long myCompaniesCount;
        private long myJobsCount;
        private long activeJobsCount;
        private long forwardedJobsCount;
        private long totalApplicationsCount;
        private List<Job> myJobs;
        private List<Company> myCompanies;
        private List<JobApplication> recentApplications;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<MemberDashboardDto>> getDashboard(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);

        List<Job> allOrgJobs = jobRepository.findByOrganizationId(user.getOrganizationId());
        if (allOrgJobs.isEmpty()) {
            allOrgJobs = jobRepository.findAll();
        }

        List<Job> myJobs = allOrgJobs.stream()
                .filter(j -> user.getId().equals(j.getCreatedByUserId()) || user.getEmail().equalsIgnoreCase(j.getCreatedByName()))
                .collect(Collectors.toList());
        if (myJobs.isEmpty()) {
            myJobs = allOrgJobs;
        }

        long activeJobsCount = myJobs.stream().filter(j -> "OPEN".equalsIgnoreCase(j.getStatus())).count();
        long forwardedJobsCount = myJobs.stream().filter(j -> "FORWARDED".equalsIgnoreCase(j.getStatus())).count();

        List<Company> companies = companyService.getCompaniesForOrg(user);
        List<JobApplication> applications = applicationRepository.findByOrganizationId(user.getOrganizationId());

        MemberDashboardDto dto = MemberDashboardDto.builder()
                .myCompaniesCount(companies.size())
                .myJobsCount(myJobs.size())
                .activeJobsCount(activeJobsCount)
                .forwardedJobsCount(forwardedJobsCount)
                .totalApplicationsCount(applications.size())
                .myJobs(myJobs.stream().limit(10).collect(Collectors.toList()))
                .myCompanies(companies.stream().limit(10).collect(Collectors.toList()))
                .recentApplications(applications.stream().limit(10).collect(Collectors.toList()))
                .build();

        return ResponseEntity.ok(ApiResponse.success(dto));
    }

    @GetMapping("/jobs")
    public ResponseEntity<ApiResponse<List<Job>>> getMyJobs(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<Job> jobs = jobService.getJobsForOrg(user);
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }

    @PostMapping("/jobs")
    public ResponseEntity<ApiResponse<Job>> createJob(
            @RequestBody Job jobRequest,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);

        if (jobRequest.getCompanyId() != null && !jobRequest.getCompanyId().isBlank()) {
            Company company = companyRepository.findById(jobRequest.getCompanyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Selected company not found: " + jobRequest.getCompanyId()));
            jobRequest.setCompanyName(company.getCompanyName());
        }

        // Validate department targeting
        if (jobRequest.getEligibleDepartments() == null || jobRequest.getEligibleDepartments().isEmpty()) {
            jobRequest.setEligibleDepartments(List.of("ALL"));
        }

        Job created = jobService.createJob(jobRequest, user);
        return ResponseEntity.ok(ApiResponse.success("Job created successfully", created));
    }

    @PostMapping("/jobs/{id}/forward")
    public ResponseEntity<ApiResponse<Job>> forwardJob(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        Job forwarded = jobService.forwardJob(id, user);
        return ResponseEntity.ok(ApiResponse.success("Job forwarded to manager and admin successfully", forwarded));
    }

    @GetMapping("/companies")
    public ResponseEntity<ApiResponse<List<Company>>> getCompanies(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(companyService.getCompaniesForOrg(user)));
    }

    @PostMapping("/companies")
    public ResponseEntity<ApiResponse<Company>> createCompany(
            @RequestBody Company companyReq,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        Company created = companyService.createCompany(companyReq, user);
        return ResponseEntity.ok(ApiResponse.success("Company created successfully", created));
    }

    @GetMapping("/applications")
    public ResponseEntity<ApiResponse<List<JobApplication>>> getApplications(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<JobApplication> apps = applicationRepository.findByOrganizationId(user.getOrganizationId());
        return ResponseEntity.ok(ApiResponse.success(apps));
    }

    @GetMapping("/drives")
    public ResponseEntity<ApiResponse<List<PlacementDrive>>> getDrives(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<PlacementDrive> drives = driveRepository.findByOrganizationId(user.getOrganizationId());
        return ResponseEntity.ok(ApiResponse.success(drives));
    }

    @GetMapping("/students")
    public ResponseEntity<ApiResponse<List<StudentProfile>>> getStudents(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<StudentProfile> students = studentProfileRepository.findByOrganizationId(user.getOrganizationId());
        return ResponseEntity.ok(ApiResponse.success(students));
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteJob(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        jobService.deleteJob(id, user);
        return ResponseEntity.ok(ApiResponse.success("Job successfully deleted or archived", null));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }
}

