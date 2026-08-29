package com.camflow.organization.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.organization.service.ReportsService;
import com.camflow.placement.model.Company;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.PlacementDrive;
import com.camflow.placement.repository.JobRepository;
import com.camflow.placement.service.CompanyService;
import com.camflow.placement.service.JobService;
import com.camflow.placement.service.PlacementDriveService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/org-manager")
@PreAuthorize("hasAuthority('ORG_MANAGER')")
@RequiredArgsConstructor
public class OrgManagerController {

    private final JobService jobService;
    private final JobRepository jobRepository;
    private final PlacementDriveService driveService;
    private final CompanyService companyService;
    private final ReportsService reportsService;
    private final UserRepository userRepository;

    // Companies
    @GetMapping("/companies")
    public ResponseEntity<ApiResponse<List<Company>>> getCompanies(@AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(companyService.getCompaniesForOrg(manager)));
    }

    // Jobs
    @GetMapping("/jobs")
    public ResponseEntity<ApiResponse<List<Job>>> getJobs(@AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(jobService.getJobsForOrg(manager)));
    }

    @PostMapping("/jobs/{id}/approve")
    public ResponseEntity<ApiResponse<Job>> approveJob(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + id));
        job.setStatus("APPROVED_BY_MANAGER");
        jobRepository.save(job);
        return ResponseEntity.ok(ApiResponse.success("Job approved by manager", job));
    }

    @PostMapping("/jobs/{id}/reject")
    public ResponseEntity<ApiResponse<Job>> rejectJob(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + id));
        job.setStatus("REJECTED_BY_MANAGER");
        jobRepository.save(job);
        return ResponseEntity.ok(ApiResponse.success("Job rejected by manager", job));
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteJob(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        jobService.deleteJob(id, manager);
        return ResponseEntity.ok(ApiResponse.success("Job successfully deleted or archived", null));
    }

    // Drives
    @GetMapping("/drives")
    public ResponseEntity<ApiResponse<List<PlacementDrive>>> getDrives(@AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(driveService.getDrivesForOrg(manager)));
    }

    @PostMapping("/drives")
    public ResponseEntity<ApiResponse<PlacementDrive>> createDrive(
            @RequestBody PlacementDrive drive,
            @AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Drive scheduled", driveService.createDrive(drive, manager)));
    }

    @PutMapping("/drives/{id}/status")
    public ResponseEntity<ApiResponse<PlacementDrive>> updateDriveStatus(
            @PathVariable String id,
            @RequestParam String status,
            @RequestBody(required = false) PlacementDrive stats,
            @AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Drive updated", driveService.updateDriveStatus(id, status, stats, manager)));
    }

    // Reports
    @GetMapping("/reports/department")
    public ResponseEntity<ApiResponse<List<ReportsService.DepartmentReportRow>>> getDepartmentReport(@AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(reportsService.getDepartmentReport(manager)));
    }

    @GetMapping("/reports/company")
    public ResponseEntity<ApiResponse<List<ReportsService.CompanyReportRow>>> getCompanyReport(@AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(reportsService.getCompanyReport(manager)));
    }

    @GetMapping("/reports/export/csv")
    public ResponseEntity<String> exportCsv(
            @RequestParam(defaultValue = "department") String type,
            @AuthenticationPrincipal UserPrincipal principal) {
        User manager = getUserFromPrincipal(principal);
        String csvData = reportsService.exportCsv(manager, type);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + type + "_report.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvData);
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        if (principal == null || principal.getUserId() == null) {
            return null;
        }
        return userRepository.findById(principal.getUserId()).orElse(null);
    }
}
