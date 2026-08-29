package com.camflow.organization.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrganizationResponse {
    private String id;
    private String collegeName;
    private String organizationName;
    private String campusName;
    private String campusAddress;
    private String website;
    private String contactEmail;
    private String contactPhone;
    private List<String> departments;
    private List<String> programs;
    private List<String> graduationBatches;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
