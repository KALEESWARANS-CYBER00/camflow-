package com.camflow.organization.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.notification.model.Notification;
import com.camflow.notification.repository.NotificationRepository;
import com.camflow.organization.model.Program;
import com.camflow.organization.service.OrgAdminService;
import com.camflow.organization.service.ReportsService;
import com.camflow.placement.model.Company;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.PlacementDrive;
import com.camflow.placement.service.CompanyService;
import com.camflow.placement.service.JobService;
import com.camflow.placement.service.PlacementDriveService;
import com.camflow.user.model.AccessRequest;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/org-admin")
@PreAuthorize("hasAuthority('ORG_ADMIN')")
@RequiredArgsConstructor
public class OrgAdminController {

    private final OrgAdminService orgAdminService;
    private final CompanyService companyService;
    private final JobService jobService;
    private final PlacementDriveService driveService;
    private final ReportsService reportsService;
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<OrgAdminService.AdminDashboardDto>> getDashboard(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(orgAdminService.getDashboard(admin)));
    }

    // Programs
    @GetMapping("/programs")
    public ResponseEntity<ApiResponse<List<Program>>> getPrograms(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(orgAdminService.getPrograms(admin)));
    }

    @PostMapping("/programs")
    public ResponseEntity<ApiResponse<Program>> createProgram(
            @RequestBody Program program,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Program created", orgAdminService.createProgram(program, admin)));
    }

    // Access Requests
    @GetMapping("/access-requests")
    public ResponseEntity<ApiResponse<List<AccessRequest>>> getAccessRequests(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(orgAdminService.getAccessRequests(admin)));
    }

    @PostMapping("/access-requests/{id}/approve")
    public ResponseEntity<ApiResponse<AccessRequest>> approveAccessRequest(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Access request approved", orgAdminService.approveAccessRequest(id, admin)));
    }

    @PostMapping("/access-requests/{id}/reject")
    public ResponseEntity<ApiResponse<AccessRequest>> rejectAccessRequest(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Access request rejected", orgAdminService.rejectAccessRequest(id, admin)));
    }

    // Student Import
    @PostMapping("/students/import/preview")
    public ResponseEntity<ApiResponse<OrgAdminService.StudentImportPreview>> previewImport(
            @RequestBody List<OrgAdminService.StudentImportRow> rows,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(orgAdminService.previewImport(rows, admin)));
    }

    @PostMapping("/students/import/commit")
    public ResponseEntity<ApiResponse<Integer>> commitImport(
            @RequestBody List<OrgAdminService.StudentImportRow> rows,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        int count = orgAdminService.commitImport(rows, admin);
        return ResponseEntity.ok(ApiResponse.success("Imported " + count + " students successfully", count));
    }

    // Companies
    @GetMapping("/companies")
    public ResponseEntity<ApiResponse<List<Company>>> getCompanies(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(companyService.getCompaniesForOrg(admin)));
    }

    @PostMapping("/companies")
    public ResponseEntity<ApiResponse<Company>> createCompany(
            @RequestBody Company company,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Company created", companyService.createCompany(company, admin)));
    }

    @PutMapping("/companies/{id}")
    public ResponseEntity<ApiResponse<Company>> updateCompany(
            @PathVariable String id,
            @RequestBody Company company,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Company updated", companyService.updateCompany(id, company, admin)));
    }

    // Jobs
    @GetMapping("/jobs")
    public ResponseEntity<ApiResponse<List<Job>>> getJobs(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(jobService.getJobsForOrg(admin)));
    }

    @PostMapping("/jobs")
    public ResponseEntity<ApiResponse<Job>> createJob(
            @RequestBody Job job,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Job posting created", jobService.createJob(job, admin)));
    }

    @PostMapping("/jobs/{id}/forward")
    public ResponseEntity<ApiResponse<Job>> forwardJob(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Job forwarded", jobService.forwardJob(id, admin)));
    }

    // Drives
    @GetMapping("/drives")
    public ResponseEntity<ApiResponse<List<PlacementDrive>>> getDrives(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(driveService.getDrivesForOrg(admin)));
    }

    @PostMapping("/drives")
    public ResponseEntity<ApiResponse<PlacementDrive>> createDrive(
            @RequestBody PlacementDrive drive,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Drive scheduled", driveService.createDrive(drive, admin)));
    }

    @PutMapping("/drives/{id}/status")
    public ResponseEntity<ApiResponse<PlacementDrive>> updateDriveStatus(
            @PathVariable String id,
            @RequestParam String status,
            @RequestBody(required = false) PlacementDrive stats,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success("Drive updated", driveService.updateDriveStatus(id, status, stats, admin)));
    }

    // Reports
    @GetMapping("/reports/department")
    public ResponseEntity<ApiResponse<List<ReportsService.DepartmentReportRow>>> getDepartmentReport(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(reportsService.getDepartmentReport(admin)));
    }

    @GetMapping("/reports/company")
    public ResponseEntity<ApiResponse<List<ReportsService.CompanyReportRow>>> getCompanyReport(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        return ResponseEntity.ok(ApiResponse.success(reportsService.getCompanyReport(admin)));
    }

    @GetMapping("/reports/export/csv")
    public ResponseEntity<String> exportCsv(
            @RequestParam(defaultValue = "department") String type,
            @AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        String csvData = reportsService.exportCsv(admin, type);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=" + type + "_report.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvData);
    }

    // Notifications
    @GetMapping("/notifications")
    public ResponseEntity<ApiResponse<List<Notification>>> getNotifications(@AuthenticationPrincipal UserPrincipal principal) {
        User admin = getUserFromPrincipal(principal);
        List<Notification> list = notificationRepository.findByOrganizationIdAndTargetRoleOrderByCreatedAtDesc(admin.getOrganizationId(), "ORG_ADMIN");
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    @PutMapping("/notifications/{id}/read")
    public ResponseEntity<ApiResponse<String>> markNotificationRead(@PathVariable String id) {
        notificationRepository.findById(id).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
        return ResponseEntity.ok(ApiResponse.success("Notification marked as read"));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }
}
