package com.camflow.placement.model;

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
@Document(collection = "companies")
public class Company {

    @Id
    private String id;
    private String organizationId;
    private String companyName;
    private String industry;
    private String website;
    private String contactEmail;
    private String contactPhone;
    private String location;
    
    // Statuses: COLD, WARM, HARD, DRIVE_COMPLETED
    @Builder.Default
    private String status = "WARM";
    
    private String createdByUserId;
    private String createdByName;
    private String createdByRole;
    
    @Builder.Default
    private Instant createdAt = Instant.now();
    @Builder.Default
    private Instant updatedAt = Instant.now();
}
