package com.camflow.organization.service;

import com.camflow.audit.service.AuditLogService;
import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.*;
import com.camflow.organization.dto.OrganizationRequest;
import com.camflow.organization.dto.OrganizationResponse;
import com.camflow.organization.model.Organization;
import com.camflow.organization.repository.OrganizationRepository;
import com.camflow.profile.model.AdminProfile;
import com.camflow.profile.repository.AdminProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrganizationService {

    private final OrganizationRepository organizationRepository;
    private final UserRepository userRepository;
    private final AdminProfileRepository adminProfileRepository;
    private final AuditLogService auditLogService;

    @Transactional
    public OrganizationResponse createOrganization(OrganizationRequest req, User creator) {
        if (creator.getRole() != UserRole.ORG_ADMIN) {
            throw new AccessDeniedException("Only users with role ORG_ADMIN can create an organization");
        }

        Organization org = Organization.builder()
                .collegeName(req.getCollegeName())
                .organizationName(req.getOrganizationName())
                .campusName(req.getCampusName() != null ? req.getCampusName() : "Main Campus")
                .campusAddress(req.getCampusAddress())
                .website(req.getWebsite())
                .contactEmail(req.getContactEmail())
                .contactPhone(req.getContactPhone())
                .departments(req.getDepartments() != null ? req.getDepartments() : List.of("CSE", "IT", "ECE", "EEE", "MECH"))
                .programs(req.getPrograms() != null ? req.getPrograms() : List.of("B.Tech", "M.Tech", "B.E"))
                .graduationBatches(req.getGraduationBatches() != null ? req.getGraduationBatches() : List.of("2024", "2025", "2026", "2027"))
                .createdBy(creator.getId())
                .build();

        Organization saved = organizationRepository.save(org);

        // Update creator user & profile with organizationId
        creator.setOrganizationId(saved.getId());
        userRepository.save(creator);

        AdminProfile adminProfile = adminProfileRepository.findByUserId(creator.getId())
                .orElseGet(() -> AdminProfile.builder().userId(creator.getId()).email(creator.getEmail()).build());
        adminProfile.setOrganizationId(saved.getId());
        adminProfileRepository.save(adminProfile);

        auditLogService.logEvent(creator.getId(), creator.getEmail(), saved.getId(), "ORGANIZATION_CREATED", "ORGANIZATION", saved.getId(), "Created organization: " + saved.getOrganizationName());

        return mapToResponse(saved);
    }

    public OrganizationResponse getOrganizationById(String id, User currentUser) {
        // Multi-tenant check: User must belong to organization unless system admin/recruiter viewing public info
        if (currentUser.getOrganizationId() != null && !currentUser.getOrganizationId().equals(id)) {
            throw new AccessDeniedException("Multi-tenant restriction: Cannot access data of another organization");
        }

        Organization org = organizationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Organization not found with ID: " + id));

        return mapToResponse(org);
    }

    @Transactional
    public OrganizationResponse updateOrganization(String id, OrganizationRequest req, User currentUser) {
        if (currentUser.getRole() != UserRole.ORG_ADMIN) {
            throw new AccessDeniedException("Only ORG_ADMIN can update organization details");
        }
        if (!id.equals(currentUser.getOrganizationId())) {
            throw new AccessDeniedException("Cannot update organization other than your own");
        }

        Organization org = organizationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Organization not found with ID: " + id));

        if (req.getCollegeName() != null) org.setCollegeName(req.getCollegeName());
        if (req.getOrganizationName() != null) org.setOrganizationName(req.getOrganizationName());
        if (req.getCampusName() != null) org.setCampusName(req.getCampusName());
        if (req.getCampusAddress() != null) org.setCampusAddress(req.getCampusAddress());
        if (req.getWebsite() != null) org.setWebsite(req.getWebsite());
        if (req.getContactEmail() != null) org.setContactEmail(req.getContactEmail());
        if (req.getContactPhone() != null) org.setContactPhone(req.getContactPhone());
        if (req.getDepartments() != null) org.setDepartments(req.getDepartments());
        if (req.getPrograms() != null) org.setPrograms(req.getPrograms());
        if (req.getGraduationBatches() != null) org.setGraduationBatches(req.getGraduationBatches());

        Organization updated = organizationRepository.save(org);

        auditLogService.logEvent(currentUser.getId(), currentUser.getEmail(), id, "ORGANIZATION_UPDATED", "ORGANIZATION", id, "Updated organization details");

        return mapToResponse(updated);
    }

    public List<OrganizationResponse> getAllOrganizationsPublic() {
        return organizationRepository.findAll().stream()
                .map(this::mapToResponse)
                .toList();
    }

    private OrganizationResponse mapToResponse(Organization org) {
        return OrganizationResponse.builder()
                .id(org.getId())
                .collegeName(org.getCollegeName())
                .organizationName(org.getOrganizationName())
                .campusName(org.getCampusName())
                .campusAddress(org.getCampusAddress())
                .website(org.getWebsite())
                .contactEmail(org.getContactEmail())
                .contactPhone(org.getContactPhone())
                .departments(org.getDepartments())
                .programs(org.getPrograms())
                .graduationBatches(org.getGraduationBatches())
                .createdBy(org.getCreatedBy())
                .createdAt(org.getCreatedAt())
                .updatedAt(org.getUpdatedAt())
                .build();
    }
}
