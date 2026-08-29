package com.camflow.dashboard.dto;

import com.camflow.audit.model.AuditLog;
import com.camflow.chat.model.Conversation;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ManagerDashboardSummaryDto {
    private String organizationId;
    private String managerUserId;
    private long assignedMembersCount;
    private long companiesCount;
    private long activeJobsCount;
    private long applicantsCount;

    // Pipeline counts
    private long appliedCount;
    private long shortlistedCount;
    private long interviewCount;
    private long selectedCount;
    private long placedCount;

    private long upcomingDrivesCount;

    private List<AuditLog> memberActivities;
    private List<Conversation> recentConversations;
}
