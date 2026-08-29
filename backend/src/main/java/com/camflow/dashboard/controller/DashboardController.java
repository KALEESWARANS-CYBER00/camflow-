package com.camflow.dashboard.controller;

import com.camflow.common.dto.ApiResponse;
import com.camflow.dashboard.dto.DashboardSummaryDto;
import com.camflow.dashboard.service.DashboardService;
import com.camflow.config.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<DashboardSummaryDto>> getDashboardSummary(@AuthenticationPrincipal UserPrincipal principal) {
        String orgId = principal != null ? principal.getOrganizationId() : null;
        DashboardSummaryDto summary = dashboardService.getSummaryForOrg(orgId);
        return ResponseEntity.ok(ApiResponse.success("Dashboard metrics retrieved", summary));
    }

    @GetMapping("/manager-summary")
    public ResponseEntity<ApiResponse<com.camflow.dashboard.dto.ManagerDashboardSummaryDto>> getManagerSummary(
            @AuthenticationPrincipal com.camflow.auth.model.User currentUser) {
        com.camflow.dashboard.dto.ManagerDashboardSummaryDto summary = dashboardService.getManagerSummary(currentUser);
        return ResponseEntity.ok(ApiResponse.success(summary, "Manager dashboard metrics retrieved"));
    }
}
