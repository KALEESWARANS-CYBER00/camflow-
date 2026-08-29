package com.camflow.placement.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "jobs")
public class Job {

    @Id
    private String id;
    private String organizationId;
    private String companyId;
    private String companyName;
    private String jobTitle;
    private String jobDescription;
    private String location;
    private Double ctcLpa;
    private List<String> eligibleDepartments;
    private List<Integer> eligibleGraduationYears;
    private Double minCgpa;
    
    // Statuses: DRAFT, OPEN, FORWARDED, CLOSED
    @Builder.Default
    private String status = "OPEN";
    
    private String createdByUserId;
    private String createdByName;
    private String createdByRole;
    
    @Builder.Default
    private Integer applicationsCount = 0;
    
    @Builder.Default
    private Instant createdAt = Instant.now();
    @Builder.Default
    private Instant updatedAt = Instant.now();
}
