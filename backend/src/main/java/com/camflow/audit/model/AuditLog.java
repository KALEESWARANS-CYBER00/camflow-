package com.camflow.audit.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "audit_logs")
public class AuditLog {

    @Id
    private String id;

    @Indexed
    private String actorUserId;
    private String actorEmail;
    private String actorRole;

    @Indexed
    private String organizationId;

    private String action;
    private String resourceType;
    private String resourceId;
    private String details;
    private String beforeState;
    private String afterState;
    private String ipAddress;
    private String userAgent;

    @CreatedDate
    private LocalDateTime timestamp;

    public String getActorId() { return actorUserId; }
    public void setActorId(String actorId) { this.actorUserId = actorId; }
    public String getEntityType() { return resourceType; }
    public void setEntityType(String type) { this.resourceType = type; }
    public String getEntityId() { return resourceId; }
    public void setEntityId(String id) { this.resourceId = id; }
    public LocalDateTime getCreatedAt() { return timestamp; }
}
