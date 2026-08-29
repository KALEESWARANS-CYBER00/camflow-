package com.camflow.dashboard.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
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

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<DashboardSummaryDto>> getDashboardSummary(@AuthenticationPrincipal UserPrincipal principal) {
        String orgId = principal != null ? principal.getOrganizationId() : null;
        DashboardSummaryDto summary = dashboardService.getSummaryForOrg(orgId);
        return ResponseEntity.ok(ApiResponse.success("Dashboard metrics retrieved", summary));
    }

    @GetMapping({"/manager-summary", "/manager/summary"})
    public ResponseEntity<ApiResponse<com.camflow.dashboard.dto.ManagerDashboardSummaryDto>> getManagerSummary(
            @AuthenticationPrincipal UserPrincipal principal) {
        User currentUser = getUserFromPrincipal(principal);
        com.camflow.dashboard.dto.ManagerDashboardSummaryDto summary = dashboardService.getManagerSummary(currentUser);
        return ResponseEntity.ok(ApiResponse.success("Manager dashboard metrics retrieved", summary));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        if (principal == null || principal.getUserId() == null) return null;
        return userRepository.findById(principal.getUserId()).orElse(null);
    }
}
