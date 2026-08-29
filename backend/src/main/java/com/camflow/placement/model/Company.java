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
@Document(collection = "companies")
@CompoundIndexes({
        @CompoundIndex(name = "org_comp_name_idx", def = "{'organizationId': 1, 'companyName': 1}")
})
public class Company {

    @Id
    private String id;

    @Indexed
    private String organizationId;
    private String companyName;
    private String industry;
    private String website;
    private String contactEmail;
    private String contactPhone;
    private String contactPerson;
    private String location;
    private String address;
    private Integer employeeCount;
    private String managerId;
    private String memberId;

    // Statuses: COLD, WARM, hot, DRIVE_COMPLETED
    @Builder.Default
    private String status = "WARM";

    private String createdByUserId;
    private String createdByName;
    private String createdByRole;

    @Builder.Default
    private Instant createdAt = Instant.now();
    @Builder.Default
    private Instant updatedAt = Instant.now();

    public String getName() {
        return companyName;
    }

    public void setName(String name) {
        this.companyName = name;
    }
}
