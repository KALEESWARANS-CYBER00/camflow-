package com.camflow.placement.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.CompoundIndexes;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "job_applications")
@CompoundIndexes({
    @CompoundIndex(name = "idx_student_job_uniq", def = "{'studentId': 1, 'jobId': 1}", unique = true)
})
public class JobApplication {

    @Id
    private String id;
    private String organizationId;
    private String jobId;
    private String companyId;
    private String companyName;
    private String jobTitle;
    private String studentId;
    private String userId;
    private String studentName;
    private String rollNumber;
    private String department;
    private Double cgpa;
    private String email;
    private String mobileNumber;
    private String resumeLink;
    private Integer atsScore;
    
    // Stages: APPLIED, SHORTLISTED, INTERVIEW_SCHEDULED, SELECTED, OFFER_ISSUED, REJECTED
    @Builder.Default
    private String stage = "APPLIED";
    
    @Builder.Default
    private Instant appliedAt = Instant.now();
    
    @Builder.Default
    private Instant updatedAt = Instant.now();
}
