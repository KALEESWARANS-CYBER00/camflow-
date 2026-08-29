package com.camflow.profile.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.CompoundIndexes;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "student_profiles")
@CompoundIndexes({
    @CompoundIndex(name = "org_roll_idx", def = "{'organizationId': 1, 'rollNumber': 1}", unique = true),
    @CompoundIndex(name = "org_email_idx", def = "{'organizationId': 1, 'email': 1}", unique = true)
})
public class StudentProfile {

    @Id
    private String id;

    @Indexed
    private String userId;

    @Indexed
    private String organizationId;

    private String campusId;

    // Required Fields
    private String rollNumber;
    private String name;
    private String department;
    private Integer graduationYear;
    private String email;
    private String mobileNumber;
    private Double ugCgpa;
    private Double sslcPercentage;
    private Double hscPercentage;

    // Skills & Technical End-to-End Profiling
    private List<String> skills;
    private List<String> certifications;

    // Resumes Management
    private List<ResumeItem> resumes;

    // Saved Jobs
    private List<String> savedJobIds;

    // Optional Fields
    private String gender; // e.g. Male, Female, Other
    private String hostelOrDayScholar; // HOSTELLER, DAY_SCHOLAR
    private Double pgCgpa;
    private String github;
    private String linkedin;
    private String portfolio;
    private String resumeLink;
    private String selfIntroLink;
    private String photoLink;

    @Builder.Default
    private String placementStatus = "UNPLACED"; // UNPLACED, PLACED, OFFERED
    
    @Builder.Default
    private Integer activeBacklogs = 0;

    @Builder.Default
    private Integer historyOfBacklogs = 0;

    private List<String> projects;

    public String getRollNo() { return rollNumber; }
    public void setRollNo(String rollNo) { this.rollNumber = rollNo; }
    public Double getHslcPercentage() { return hscPercentage; }
    public void setHslcPercentage(Double val) { this.hscPercentage = val; }
    public String getResidenceType() { return hostelOrDayScholar; }
    public void setResidenceType(String val) { this.hostelOrDayScholar = val; }
    public String getPlacedStatus() { return placementStatus; }
    public void setPlacedStatus(String val) { this.placementStatus = val; }

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
