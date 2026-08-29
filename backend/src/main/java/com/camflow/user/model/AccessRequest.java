package com.camflow.user.model;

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
@Document(collection = "student_access_requests")
public class AccessRequest {

    @Id
    private String id;
    private String organizationId;
    private String campusId;
    private String studentName;
    private String email;
    private String rollNumber;
    private String department;
    @Builder.Default
    private String status = "PENDING";
    @Builder.Default
    private Instant requestedAt = Instant.now();
    private Instant reviewedAt;
    private String reviewedBy;
}
