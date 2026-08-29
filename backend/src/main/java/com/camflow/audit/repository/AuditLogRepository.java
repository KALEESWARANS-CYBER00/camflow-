package com.camflow.audit.repository;

import com.camflow.audit.model.AuditLog;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AuditLogRepository extends MongoRepository<AuditLog, String> {
    List<AuditLog> findByOrganizationIdOrderByTimestampDesc(String organizationId);
    List<AuditLog> findTop10ByOrganizationIdOrderByTimestampDesc(String organizationId);
    List<AuditLog> findByActorUserIdOrderByTimestampDesc(String actorUserId);
    List<AuditLog> findAllByOrderByTimestampDesc();
}
