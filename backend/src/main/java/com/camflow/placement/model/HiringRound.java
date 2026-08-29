package com.camflow.placement.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HiringRound {
    private String id;
    private String name;
    private String type; // APTITUDE, TECHNICAL_INTERVIEW, HR_INTERVIEW, CODING, GROUP_DISCUSSION
    private String description;
    private Instant scheduledAt;
    private String location;
    private String meetingLink;
    
    @Builder.Default
    private String status = "SCHEDULED"; // SCHEDULED, IN_PROGRESS, COMPLETED, CANCELLED
}
