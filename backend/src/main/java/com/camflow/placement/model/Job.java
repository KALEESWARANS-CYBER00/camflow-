package com.camflow.placement.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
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

    @Indexed
    private String organizationId;

    @Indexed
    private String companyId;

    @Indexed
    private String memberId;

    @Indexed
    private String managerId;

    private String companyName;
    private String jobTitle;
    private String jobDescription;
    private String location;
    private String employmentType; // FULL_TIME, INTERNSHIP, INTERN_PLUS_FULLTIME
    private Double ctcLpa;
    private Double minimumCtc;
    private Double maximumCtc;

    private List<String> eligibleDepartments;
    private List<Integer> eligibleGraduationYears;
    private Double minCgpa;
    private Double minimumSslc;
    private Double minimumHslc;
    private Double minimumUgCgpa;
    private Double minimumPgCgpa;

    private List<String> requiredSkills;
    private List<String> preferredSkills;
    private Instant applicationDeadline;

    private Instant forwardedAt;
    private Instant approvedAt;
    private List<HiringRound> rounds;
    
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

    public String getTitle() { return jobTitle; }
    public void setTitle(String title) { this.jobTitle = title; }
    public String getDescription() { return jobDescription; }
    public void setDescription(String desc) { this.jobDescription = desc; }
    public String getCreatedBy() { return createdByUserId; }
    public void setCreatedBy(String createdBy) { this.createdByUserId = createdBy; }
}
