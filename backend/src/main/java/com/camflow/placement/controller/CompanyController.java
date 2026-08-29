package com.camflow.placement.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.placement.dto.CompanyImportResult;
import com.camflow.placement.dto.CompanyImportRow;
import com.camflow.placement.model.Company;
import com.camflow.placement.service.CompanyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/companies")
@RequiredArgsConstructor
public class CompanyController {

    private final CompanyService companyService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Company>>> getCompanies(@AuthenticationPrincipal UserPrincipal principal) {
        User currentUser = getUserFromPrincipal(principal);
        List<Company> companies = companyService.getCompaniesForOrg(currentUser);
        return ResponseEntity.ok(ApiResponse.success(companies));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Company>> createCompany(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody Company company) {
        User currentUser = getUserFromPrincipal(principal);
        Company created = companyService.createCompany(company, currentUser);
        return ResponseEntity.ok(ApiResponse.success("Company created successfully", created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Company>> updateCompany(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String id,
            @RequestBody Company company) {
        User currentUser = getUserFromPrincipal(principal);
        Company updated = companyService.updateCompany(id, company, currentUser);
        return ResponseEntity.ok(ApiResponse.success("Company updated successfully", updated));
    }

    @PostMapping("/import")
    public ResponseEntity<ApiResponse<CompanyImportResult>> importCompanies(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody List<CompanyImportRow> rows) {
        User currentUser = getUserFromPrincipal(principal);
        CompanyImportResult result = companyService.importCompanies(rows, currentUser);
        return ResponseEntity.ok(ApiResponse.success("Company import processed successfully", result));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        if (principal == null || principal.getUserId() == null) return null;
        return userRepository.findById(principal.getUserId()).orElse(null);
    }
}
