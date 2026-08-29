package com.camflow.organization.model;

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
@Document(collection = "programs")
public class Program {

    @Id
    private String id;
    private String organizationId;
    private String departmentId;
    private String departmentName;
    private String programName;
    private String degree;
    private Integer durationYears;
    private Integer graduationYear;
    @Builder.Default
    private boolean active = true;
    @Builder.Default
    private Instant createdAt = Instant.now();
    @Builder.Default
    private Instant updatedAt = Instant.now();
}
