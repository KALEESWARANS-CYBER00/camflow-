package com.camflow.placement.service;

import com.camflow.audit.service.AuditLogService;
import com.camflow.auth.model.User;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.notification.model.Notification;
import com.camflow.notification.repository.NotificationRepository;
import com.camflow.placement.model.PlacementDrive;
import com.camflow.placement.repository.PlacementDriveRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PlacementDriveService {

    private final PlacementDriveRepository driveRepository;
    private final NotificationRepository notificationRepository;
    private final AuditLogService auditLogService;

    public List<PlacementDrive> getDrivesForOrg(User user) {
        if (user == null) return List.of();
        if (user.getOrganizationId() == null || user.getOrganizationId().trim().isEmpty()) {
            return driveRepository.findAll();
        }
        return driveRepository.findByOrganizationId(user.getOrganizationId());
    }

    public PlacementDrive createDrive(PlacementDrive drive, User user) {
        drive.setOrganizationId(user.getOrganizationId());
        drive.setCampusId(user.getCampusId() != null ? user.getCampusId() : "Rathinam Tech Zone Campus");

        PlacementDrive saved = driveRepository.save(drive);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "DRIVE_SCHEDULED", "PLACEMENT_DRIVE", saved.getId(), "Scheduled placement drive: " + saved.getCompanyName() + " (" + saved.getJobTitle() + ")");

        return saved;
    }

    public PlacementDrive updateDriveStatus(String id, String newStatus, PlacementDrive stats, User user) {
        PlacementDrive drive = driveRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Drive not found: " + id));

        drive.setStatus(newStatus);
        if (stats != null) {
            if (stats.getTotalApplicants() != null) drive.setTotalApplicants(stats.getTotalApplicants());
            if (stats.getShortlistedCount() != null) drive.setShortlistedCount(stats.getShortlistedCount());
            if (stats.getSelectedCount() != null) drive.setSelectedCount(stats.getSelectedCount());
            if (stats.getOffersCount() != null) drive.setOffersCount(stats.getOffersCount());
            if (stats.getPlacedCount() != null) drive.setPlacedCount(stats.getPlacedCount());
            if (stats.getPlacedStudentIds() != null) drive.setPlacedStudentIds(stats.getPlacedStudentIds());
            if (stats.getHighestCtc() != null) drive.setHighestCtc(stats.getHighestCtc());
            if (stats.getAverageCtc() != null) drive.setAverageCtc(stats.getAverageCtc());
        }

        drive.setUpdatedAt(Instant.now());
        PlacementDrive updated = driveRepository.save(drive);

        if ("DRIVE_COMPLETED".equals(newStatus)) {
            Notification adminNotif = Notification.builder()
                    .organizationId(user.getOrganizationId())
                    .targetRole("ORG_ADMIN")
                    .title("Drive Completed")
                    .message("Placement drive for " + drive.getCompanyName() + " (" + drive.getJobTitle() + ") has been completed with " + drive.getPlacedCount() + " placed students.")
                    .category("DRIVE_COMPLETED")
                    .build();
            notificationRepository.save(adminNotif);
        }

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "DRIVE_UPDATED", "PLACEMENT_DRIVE", updated.getId(), "Updated drive status: " + newStatus);

        return updated;
    }
}
