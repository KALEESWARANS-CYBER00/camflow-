package com.camflow.notification.repository;

import com.camflow.notification.model.Notification;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends MongoRepository<Notification, String> {
    List<Notification> findByOrganizationIdAndTargetUserIdOrderByCreatedAtDesc(String organizationId, String targetUserId);
    List<Notification> findByOrganizationIdAndTargetRoleOrderByCreatedAtDesc(String organizationId, String targetRole);
    long countByOrganizationIdAndTargetUserIdAndReadFalse(String organizationId, String targetUserId);
    long countByOrganizationIdAndTargetRoleAndReadFalse(String organizationId, String targetRole);
}
