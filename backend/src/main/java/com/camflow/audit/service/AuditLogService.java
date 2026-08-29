package com.camflow.audit.service;

import com.camflow.audit.model.AuditLog;
import com.camflow.audit.repository.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public void logEvent(String actorUserId, String actorEmail, String organizationId, String action, String resourceType, String resourceId, String details) {
        AuditLog log = AuditLog.builder()
                .actorUserId(actorUserId)
                .actorEmail(actorEmail)
                .organizationId(organizationId)
                .action(action)
                .resourceType(resourceType)
                .resourceId(resourceId)
                .details(details)
                .timestamp(LocalDateTime.now())
                .build();
        auditLogRepository.save(log);
    }

    public List<AuditLog> getLogsByOrganization(String organizationId) {
        return auditLogRepository.findByOrganizationIdOrderByTimestampDesc(organizationId);
    }

    public List<AuditLog> getLogsByActor(String actorUserId) {
        return auditLogRepository.findByActorUserIdOrderByTimestampDesc(actorUserId);
    }

    public List<AuditLog> getAllLogs() {
        return auditLogRepository.findAllByOrderByTimestampDesc();
    }
}
