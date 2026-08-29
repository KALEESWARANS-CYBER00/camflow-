package com.camflow.notification.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "notifications")
public class Notification {

    @Id
    private String id;

    @Indexed
    private String organizationId;

    @Indexed
    private String targetUserId;
    private String targetRole;
    private String title;
    private String message;
    private String entityType;
    private String entityId;
    private Instant readAt;
    
    // Categories: SYSTEM, PLACEMENT, APPROVALS, JOB_FORWARDED, DRIVE_COMPLETED
    @Builder.Default
    private String category = "SYSTEM";
    
    @Indexed
    @Builder.Default
    private boolean read = false;
    
    @Builder.Default
    private Instant createdAt = Instant.now();

    public String getRecipientUserId() { return targetUserId; }
    public void setRecipientUserId(String recipient) { this.targetUserId = recipient; }
    public String getType() { return category; }
    public void setType(String type) { this.category = type; }
}
