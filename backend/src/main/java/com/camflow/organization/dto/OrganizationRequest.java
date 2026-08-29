package com.camflow.organization.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrganizationRequest {
    @NotBlank(message = "College name is required")
    private String collegeName;

    @NotBlank(message = "Organization name is required")
    private String organizationName;

    private String campusName;
    private String campusAddress;
    private String website;
    private String contactEmail;
    private String contactPhone;

    private List<String> departments;
    private List<String> programs;
    private List<String> graduationBatches;
}
