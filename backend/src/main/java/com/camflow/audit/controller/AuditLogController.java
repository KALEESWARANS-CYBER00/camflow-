package com.camflow.audit.controller;

import com.camflow.audit.model.AuditLog;
import com.camflow.audit.service.AuditLogService;
import com.camflow.common.dto.ApiResponse;
import com.camflow.config.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/audit-logs")
@RequiredArgsConstructor
public class AuditLogController {

    private final AuditLogService auditLogService;

    @GetMapping("/organization/{orgId}")
    public ResponseEntity<ApiResponse<List<AuditLog>>> getOrganizationAuditLogs(
            @PathVariable String orgId,
            @AuthenticationPrincipal UserPrincipal principal) {
        // Multi-tenant check
        if (principal.getOrganizationId() != null && !principal.getOrganizationId().equals(orgId)) {
            return ResponseEntity.status(403).body(ApiResponse.error("ACCESS_DENIED", "Cannot access audit logs of another organization"));
        }
        List<AuditLog> logs = auditLogService.getLogsByOrganization(orgId);
        return ResponseEntity.ok(ApiResponse.success(logs));
    }

    @GetMapping("/my-logs")
    public ResponseEntity<ApiResponse<List<AuditLog>>> getMyAuditLogs(
            @AuthenticationPrincipal UserPrincipal principal) {
        List<AuditLog> logs = auditLogService.getLogsByActor(principal.getUserId());
        return ResponseEntity.ok(ApiResponse.success(logs));
    }
}
