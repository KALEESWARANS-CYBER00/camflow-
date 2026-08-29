package com.camflow.placement.model;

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

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "placements")
@CompoundIndexes({
    @CompoundIndex(name = "org_student_job_placement_uniq", def = "{'organizationId': 1, 'studentId': 1, 'jobId': 1}", unique = true)
})
public class PlacementRecord {

    @Id
    private String id;

    @Indexed
    private String organizationId;

    @Indexed
    private String studentId;
    private String studentName;
    private String rollNumber;
    private String department;

    @Indexed
    private String companyId;
    private String companyName;

    @Indexed
    private String jobId;
    private String jobTitle;

    private String driveId;
    private Double ctc;
    
    @Builder.Default
    private Instant placementDate = Instant.now();

    // Statuses: SELECTED, ACCEPTED, JOINED, WITHDRAWN
    @Builder.Default
    private String status = "SELECTED";

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;
}
