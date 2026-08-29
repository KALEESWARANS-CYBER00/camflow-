package com.camflow.organization.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "organizations")
public class Organization {

    @Id
    private String id;
    private String collegeName;
    private String organizationName;
    private String campusName;
    private String campusAddress;
    private String website;
    private String contactEmail;
    private String contactPhone;

    @Builder.Default
    private List<String> departments = new ArrayList<>();
    
    @Builder.Default
    private List<String> programs = new ArrayList<>();
    
    @Builder.Default
    private List<String> graduationBatches = new ArrayList<>();

    private String createdBy;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
