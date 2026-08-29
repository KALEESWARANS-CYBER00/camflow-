package com.camflow.notification.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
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
    private String organizationId;
    private String targetUserId;
    private String targetRole;
    private String title;
    private String message;
    
    // Categories: SYSTEM, PLACEMENT, APPROVALS, JOB_FORWARDED, DRIVE_COMPLETED
    @Builder.Default
    private String category = "SYSTEM";
    
    @Builder.Default
    private boolean read = false;
    
    @Builder.Default
    private Instant createdAt = Instant.now();
}
