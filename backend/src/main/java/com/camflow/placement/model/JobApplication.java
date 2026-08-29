package com.camflow.placement.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.CompoundIndexes;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "job_applications")
@CompoundIndexes({
    @CompoundIndex(name = "idx_student_job_uniq", def = "{'studentId': 1, 'jobId': 1}", unique = true),
    @CompoundIndex(name = "idx_org_student_app", def = "{'organizationId': 1, 'studentId': 1, 'jobId': 1}")
})
public class JobApplication {

    @Id
    private String id;

    @Indexed
    private String organizationId;

    @Indexed
    private String jobId;

    @Indexed
    private String companyId;

    private String companyName;
    private String jobTitle;

    @Indexed
    private String studentId;
    private String userId;
    private String studentName;
    private String rollNumber;
    private String department;
    private Double cgpa;
    private String email;
    private String mobileNumber;
    private String resumeLink;
    private String submittedResumeId;
    private String submittedPortfolioId;
    private String submittedResumeUrl;
    private String submittedPortfolioUrl;
    private Integer atsScore;
    private Integer profileScore;
    private String currentRound;
    
    // Stages: APPLIED, SHORTLISTED, INTERVIEW_SCHEDULED, SELECTED, OFFER_ISSUED, REJECTED
    @Builder.Default
    private String stage = "APPLIED";
    
    @Builder.Default
    private Instant appliedAt = Instant.now();
    
    @Builder.Default
    private Instant updatedAt = Instant.now();

    public String getStatus() { return stage; }
    public void setStatus(String status) { this.stage = status; }
}
