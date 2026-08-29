package com.camflow.placement.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "placement_drives")
public class PlacementDrive {

    @Id
    private String id;

    @Indexed
    private String organizationId;

    private String campusId;

    @Indexed
    private String companyId;
    private String companyName;

    @Indexed
    private String jobId;
    private String jobTitle;

    private Instant driveDate;
    private String startTime;
    private String endTime;
    private String venue;
    private String meetingLink;

    private List<String> eligibleDepartments;
    private List<String> applications;
    private List<String> shortlistedStudents;
    private List<String> selectedStudents;
    private List<HiringRound> rounds;
    private String createdBy;
    
    // Statuses: SCHEDULED, IN_PROGRESS, DRIVE_COMPLETED, CANCELLED
    @Builder.Default
    private String status = "SCHEDULED";
    
    @Builder.Default
    private Integer totalApplicants = 0;
    @Builder.Default
    private Integer shortlistedCount = 0;
    @Builder.Default
    private Integer selectedCount = 0;
    @Builder.Default
    private Integer offersCount = 0;
    @Builder.Default
    private Integer placedCount = 0;
    
    private Double highestCtc;
    private Double averageCtc;
    
    @Builder.Default
    private List<String> placedStudentIds = new ArrayList<>();
    
    @Builder.Default
    private Instant createdAt = Instant.now();
    @Builder.Default
    private Instant updatedAt = Instant.now();

    public String getTitle() { return jobTitle != null ? jobTitle : companyName + " Placement Drive"; }
    public String getDate() { return driveDate != null ? driveDate.toString() : ""; }
}
