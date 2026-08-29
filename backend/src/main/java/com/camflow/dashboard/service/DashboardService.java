package com.camflow.dashboard.service;

import com.camflow.audit.repository.AuditLogRepository;
import com.camflow.auth.repository.UserRepository;
import com.camflow.dashboard.dto.DashboardSummaryDto;
import com.camflow.organization.model.Organization;
import com.camflow.organization.repository.DepartmentRepository;
import com.camflow.organization.repository.OrganizationRepository;
import com.camflow.profile.repository.StudentProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class DashboardService {

    @Autowired
    private OrganizationRepository organizationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentProfileRepository studentProfileRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @Autowired
    private com.camflow.profile.repository.MemberProfileRepository memberProfileRepository;

    @Autowired
    private com.camflow.placement.repository.CompanyRepository companyRepository;

    @Autowired
    private com.camflow.chat.repository.ConversationRepository conversationRepository;

    public DashboardSummaryDto getSummaryForOrg(String organizationId) {
        DashboardSummaryDto dto = new DashboardSummaryDto();
        dto.setOrganizationId(organizationId);

        if (organizationId != null) {
            Optional<Organization> orgOpt = organizationRepository.findById(organizationId);
            orgOpt.ifPresent(org -> dto.setCollegeName(org.getCollegeName()));

            dto.setTotalStudents(studentProfileRepository.countByOrganizationId(organizationId));
            dto.setActiveUsers(userRepository.countByOrganizationId(organizationId));
            dto.setTotalDepartments(departmentRepository.findByOrganizationIdAndActiveTrue(organizationId).size());
            
            dto.setTotalCompanies(companyRepository.findByOrganizationId(organizationId).size());
            dto.setTotalJobs((int) jobRepository.countByOrganizationId(organizationId));
            dto.setTotalDrives((int) placementDriveRepository.countByOrganizationId(organizationId));
            
            var apps = jobApplicationRepository.findByOrganizationId(organizationId);
            dto.setTotalApplications(apps.size());
            long placed = apps.stream().filter(a -> "OFFER_ISSUED".equals(a.getStage()) || "PLACED".equals(a.getStage())).count();
            dto.setPlacedStudents((int) placed);
            dto.setUnplacedStudents((int) (dto.getTotalStudents() - placed));

            dto.setRecentActivity(auditLogRepository.findTop10ByOrganizationIdOrderByTimestampDesc(organizationId));
        }

        return dto;
    }

    @Autowired
    private com.camflow.placement.repository.JobRepository jobRepository;

    @Autowired
    private com.camflow.placement.repository.PlacementDriveRepository placementDriveRepository;

    @Autowired
    private com.camflow.placement.repository.JobApplicationRepository jobApplicationRepository;

    public com.camflow.dashboard.dto.ManagerDashboardSummaryDto getManagerSummary(com.camflow.auth.model.User user) {
        if (user == null) {
            return com.camflow.dashboard.dto.ManagerDashboardSummaryDto.builder().build();
        }

        String orgId = user.getOrganizationId();
        String managerId = user.getId();

        long assignedMembersCount = managerId != null ? memberProfileRepository.findByAssignedManagerId(managerId).size() : 0;
        long companiesCount = (orgId != null && !orgId.isBlank()) ? companyRepository.findByOrganizationId(orgId).size() : companyRepository.findAll().size();
        long activeJobsCount = (orgId != null && !orgId.isBlank()) ? jobRepository.countByOrganizationId(orgId) : jobRepository.findAll().size();
        long upcomingDrivesCount = (orgId != null && !orgId.isBlank()) ? placementDriveRepository.countByOrganizationId(orgId) : placementDriveRepository.findAll().size();

        var applications = (orgId != null && !orgId.isBlank()) ? jobApplicationRepository.findByOrganizationId(orgId) : jobApplicationRepository.findAll();
        if (applications == null) applications = java.util.Collections.emptyList();

        long appliedCount = applications.size();
        long shortlistedCount = applications.stream().filter(a -> a != null && "SHORTLISTED".equalsIgnoreCase(a.getStage())).count();
        long interviewCount = applications.stream().filter(a -> a != null && ("INTERVIEW_SCHEDULED".equalsIgnoreCase(a.getStage()) || "INTERVIEW".equalsIgnoreCase(a.getStage()))).count();
        long selectedCount = applications.stream().filter(a -> a != null && "SELECTED".equalsIgnoreCase(a.getStage())).count();
        long placedCount = applications.stream().filter(a -> a != null && ("OFFER_ISSUED".equalsIgnoreCase(a.getStage()) || "PLACED".equalsIgnoreCase(a.getStage()))).count();

        var convs = (orgId != null && managerId != null) ? conversationRepository.findByOrganizationIdAndManagerUserIdAndConversationType(orgId, managerId, "TEAM") : java.util.Collections.<com.camflow.chat.model.Conversation>emptyList();
        if (convs == null) convs = java.util.Collections.emptyList();

        var recentLogs = (orgId != null && !orgId.isBlank()) ? auditLogRepository.findTop10ByOrganizationIdOrderByTimestampDesc(orgId) : auditLogRepository.findAll().stream().limit(10).collect(java.util.stream.Collectors.toList());
        if (recentLogs == null) recentLogs = java.util.Collections.emptyList();

        return com.camflow.dashboard.dto.ManagerDashboardSummaryDto.builder()
                .organizationId(orgId)
                .managerUserId(managerId)
                .assignedMembersCount(assignedMembersCount)
                .companiesCount(companiesCount)
                .activeJobsCount(activeJobsCount)
                .applicantsCount(appliedCount)
                .appliedCount(appliedCount)
                .shortlistedCount(shortlistedCount)
                .interviewCount(interviewCount)
                .selectedCount(selectedCount)
                .placedCount(placedCount)
                .upcomingDrivesCount(upcomingDrivesCount)
                .memberActivities(recentLogs)
                .recentConversations(convs)
                .build();
    }
}
