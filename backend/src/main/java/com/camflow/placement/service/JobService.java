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
        return jobRepository.findByOrganizationId(user.getOrganizationId());
    }

    public Job createJob(Job job, User user) {
        job.setOrganizationId(user.getOrganizationId());
        job.setCreatedByUserId(user.getId());
        job.setCreatedByName(user.getEmail());
        job.setCreatedByRole(user.getRole().name());

        Job saved = jobRepository.save(job);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "JOB_CREATED", "JOB", saved.getId(), "Created job posting: " + saved.getJobTitle() + " at " + saved.getCompanyName());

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
                .message("Job '" + job.getJobTitle() + "' for " + job.getCompanyName() + " was forwarded by " + user.getEmail())
                .category("JOB_FORWARDED")
                .build();
        notificationRepository.save(adminNotif);

        Notification mgrNotif = Notification.builder()
                .organizationId(user.getOrganizationId())
                .targetRole("ORG_MANAGER")
                .title("Job Forwarded")
                .message("Job '" + job.getJobTitle() + "' for " + job.getCompanyName() + " was forwarded by " + user.getEmail())
                .category("JOB_FORWARDED")
                .build();
        notificationRepository.save(mgrNotif);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "JOB_FORWARDED", "JOB", job.getId(), "Forwarded job: " + job.getJobTitle());

        return updated;
    }
}
