package com.camflow.placement.service;

import com.camflow.audit.service.AuditLogService;
import com.camflow.auth.model.User;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.notification.model.Notification;
import com.camflow.notification.repository.NotificationRepository;
import com.camflow.placement.model.Job;
import com.camflow.placement.repository.JobRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;
    private final NotificationRepository notificationRepository;
    private final AuditLogService auditLogService;

    public List<Job> getJobsForOrg(User user) {
        if (user == null)
            return List.of();
        if (user.getOrganizationId() == null || user.getOrganizationId().trim().isEmpty()) {
            return jobRepository.findAll();
        }
        return jobRepository.findByOrganizationId(user.getOrganizationId());
    }

    public Job createJob(Job job, User user) {
        job.setOrganizationId(user.getOrganizationId());
        job.setCreatedByUserId(user.getId());
        job.setCreatedByName(user.getEmail());
        job.setCreatedByRole(user.getRole().name());

        Job saved = jobRepository.save(job);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "JOB_CREATED", "JOB", saved.getId(),
                "Created job posting: " + saved.getJobTitle() + " at " + saved.getCompanyName());

        return saved;
    }

    public Job forwardJob(String jobId, User user) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + jobId));

        job.setStatus("FORWARDED");
        job.setUpdatedAt(Instant.now());
        Job updated = jobRepository.save(job);

        // Real notification trigger to ORG_ADMIN & ORG_MANAGER
        Notification adminNotif = Notification.builder()
                .organizationId(user.getOrganizationId())
                .targetRole("ORG_ADMIN")
                .title("Job Forwarded")
                .message("Job '" + job.getJobTitle() + "' for " + job.getCompanyName() + " was forwarded by "
                        + user.getEmail())
                .category("JOB_FORWARDED")
                .build();
        notificationRepository.save(adminNotif);

        Notification mgrNotif = Notification.builder()
                .organizationId(user.getOrganizationId())
                .targetRole("ORG_MANAGER")
                .title("Job Forwarded")
                .message("Job '" + job.getJobTitle() + "' for " + job.getCompanyName() + " was forwarded by "
                        + user.getEmail())
                .category("JOB_FORWARDED")
                .build();
        notificationRepository.save(mgrNotif);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "JOB_FORWARDED", "JOB", job.getId(), "Forwarded job: " + job.getJobTitle());

        return updated;
    }

    public void deleteJob(String jobId, User user) {
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + jobId));

        // RBAC validation: Org Admin, Manager, or the Member who created it
        boolean isAdmin = user.getRole().name().equals("ORG_ADMIN");
        boolean isManager = user.getRole().name().equals("ORG_MANAGER");
        boolean isCreator = job.getCreatedByUserId() != null && job.getCreatedByUserId().equals(user.getId());

        if (!isAdmin && !isManager && !isCreator) {
            throw new AccessDeniedException("You do not have permission to delete this job.");
        }

        // Scope validation: Must belong to the same organization
        if (job.getOrganizationId() != null && !job.getOrganizationId().equals(user.getOrganizationId())) {
            throw new AccessDeniedException("Cannot delete job from another organization.");
        }

        // Check historical data
        boolean hasApplications = job.getApplicationsCount() != null && job.getApplicationsCount() > 0;

        if (hasApplications) {
            // Soft delete/archive
            job.setStatus("ARCHIVED");
            job.setUpdatedAt(Instant.now());
            jobRepository.save(job);
            auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                    "JOB_ARCHIVED", "JOB", job.getId(), "Archived job due to existing history: " + job.getJobTitle());
        } else {
            // hot delete
            jobRepository.delete(job);
            auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                    "JOB_DELETED", "JOB", job.getId(), "Permanently deleted job: " + job.getJobTitle());
        }
    }
}
