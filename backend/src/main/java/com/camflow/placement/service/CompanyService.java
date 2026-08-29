package com.camflow.placement.service;

import com.camflow.audit.service.AuditLogService;
import com.camflow.auth.model.User;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.placement.model.Company;
import com.camflow.placement.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CompanyService {

    private final CompanyRepository companyRepository;
    private final AuditLogService auditLogService;

    public List<Company> getCompaniesForOrg(User user) {
        if (user == null)
            return List.of();
        if (user.getOrganizationId() == null || user.getOrganizationId().trim().isEmpty()) {
            return companyRepository.findAll();
        }
        return companyRepository.findByOrganizationId(user.getOrganizationId());
    }

    public Company createCompany(Company company, User user) {
        company.setOrganizationId(user.getOrganizationId());
        company.setCreatedByUserId(user.getId());
        company.setCreatedByName(user.getEmail());
        company.setCreatedByRole(user.getRole().name());

        Company saved = companyRepository.save(company);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "COMPANY_CREATED", "COMPANY", saved.getId(), "Created company record: " + saved.getCompanyName());

        return saved;
    }

    public Company updateCompany(String id, Company req, User user) {
        Company existing = companyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Company not found: " + id));

        if (!existing.getOrganizationId().equals(user.getOrganizationId())) {
            throw new AccessDeniedException("Company does not belong to user organization");
        }

        existing.setCompanyName(req.getCompanyName());
        existing.setIndustry(req.getIndustry());
        existing.setWebsite(req.getWebsite());
        existing.setContactEmail(req.getContactEmail());
        existing.setContactPhone(req.getContactPhone());
        existing.setLocation(req.getLocation());

        // Org Admin can update status to sensitive values (WARM, hot, DRIVE_COMPLETED)
        if (req.getStatus() != null) {
            existing.setStatus(req.getStatus());
        }

        existing.setUpdatedAt(Instant.now());
        Company updated = companyRepository.save(existing);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "COMPANY_UPDATED", "COMPANY", updated.getId(),
                "Updated company: " + updated.getCompanyName() + " [Status: " + updated.getStatus() + "]");

        return updated;
    }

    public com.camflow.placement.dto.CompanyImportResult importCompanies(
            List<com.camflow.placement.dto.CompanyImportRow> rows, User user) {
        int total = rows.size();
        int validCount = 0;
        int duplicateCount = 0;
        int invalidCount = 0;
        List<String> errors = new java.util.ArrayList<>();
        List<Company> toSave = new java.util.ArrayList<>();

        List<Company> existingCompanies = companyRepository.findByOrganizationId(user.getOrganizationId());
        java.util.Set<String> existingNames = existingCompanies.stream()
                .map(c -> c.getCompanyName().toLowerCase().trim())
                .collect(java.util.stream.Collectors.toSet());

        for (int i = 0; i < rows.size(); i++) {
            com.camflow.placement.dto.CompanyImportRow row = rows.get(i);
            if (row.getCompanyName() == null || row.getCompanyName().isBlank()) {
                invalidCount++;
                errors.add("Row " + (i + 1) + ": Company name is required.");
                continue;
            }

            String normName = row.getCompanyName().toLowerCase().trim();
            if (existingNames.contains(normName)) {
                duplicateCount++;
                errors.add("Row " + (i + 1) + ": Company '" + row.getCompanyName() + "' already exists in database.");
                continue;
            }

            String status = "COLD";
            if (row.getStatus() != null && !row.getStatus().isBlank()) {
                status = row.getStatus().toUpperCase().trim();
            }

            Company company = Company.builder()
                    .organizationId(user.getOrganizationId())
                    .companyName(row.getCompanyName().trim())
                    .industry(row.getIndustry() != null ? row.getIndustry().trim() : "Technology")
                    .website(row.getWebsite() != null ? row.getWebsite().trim() : "")
                    .contactEmail(row.getContactEmail() != null ? row.getContactEmail().trim() : "")
                    .contactPhone(row.getContactPhone() != null ? row.getContactPhone().trim() : "")
                    .location(row.getLocation() != null ? row.getLocation().trim() : "Remote / Pan India")
                    .status(status)
                    .createdByUserId(user.getId())
                    .createdByName(user.getEmail())
                    .createdByRole(user.getRole().name())
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();

            toSave.add(company);
            existingNames.add(normName);
            validCount++;
        }

        List<Company> savedCompanies = companyRepository.saveAll(toSave);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "COMPANY_IMPORTED", "COMPANY_BATCH", "BATCH",
                "Imported " + savedCompanies.size() + " companies via CSV import pipeline.");

        return com.camflow.placement.dto.CompanyImportResult.builder()
                .totalRows(total)
                .validRows(validCount)
                .duplicateRows(duplicateCount)
                .invalidRows(invalidCount)
                .errors(errors)
                .importedCompanies(savedCompanies)
                .build();
    }
}
