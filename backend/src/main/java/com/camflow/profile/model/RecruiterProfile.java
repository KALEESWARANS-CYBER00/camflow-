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
@Document(collection = "recruiter_profiles")
public class RecruiterProfile {

    @Id
    private String id;

    @Indexed
    private String userId;

    // Required
    private String name;
    private String email;
    private String mobileNumber;
    private String designation;
    private String company;
    private String role; // "RECRUITER"

    // Optional
    private String photoLink;
    private String linkedin;
    private String bio;

    @CreatedDate
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
