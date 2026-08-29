package com.camflow.placement.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecruiterDashboardResponse {
    private long authorizedCompanies;
    private long activeJobs;
    private long totalApplications;
    private long newApplications;
    private long shortlistedCandidates;
    private long interviewCandidates;
    private long selectedCandidates;
    private long rejectedCandidates;
    private long upcomingDrives;
    private long completedPlacements;

    private List<Map<String, Object>> recentActivity;
}
