package com.camflow.profile.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "member_profiles")
public class MemberProfile {

    @Id
    private String id;

    @Indexed
    private String userId;

    @Indexed
    private String organizationId;

    // Required
    private String name;
    private String email;
    private String mobileNumber;
    private String role; // "ORG_MEMBER"
    private String assignedManagerId;

    // Optional
    private String photoLink;
    private String designation;
    private String bio;
    private String linkedin;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
