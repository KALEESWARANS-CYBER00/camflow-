package com.camflow.placement.controller;

import com.camflow.auth.model.User;
import com.camflow.common.dto.ApiResponse;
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

    @GetMapping
    public ResponseEntity<ApiResponse<List<Company>>> getCompanies(@AuthenticationPrincipal User currentUser) {
        List<Company> companies = companyService.getCompaniesForOrg(currentUser);
        return ResponseEntity.ok(ApiResponse.success(companies));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Company>> createCompany(
            @AuthenticationPrincipal User currentUser,
            @RequestBody Company company) {
        Company created = companyService.createCompany(company, currentUser);
        return ResponseEntity.ok(ApiResponse.success(created, "Company created successfully"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Company>> updateCompany(
            @AuthenticationPrincipal User currentUser,
            @PathVariable String id,
            @RequestBody Company company) {
        Company updated = companyService.updateCompany(id, company, currentUser);
        return ResponseEntity.ok(ApiResponse.success(updated, "Company updated successfully"));
    }

    @PostMapping("/import")
    public ResponseEntity<ApiResponse<CompanyImportResult>> importCompanies(
            @AuthenticationPrincipal User currentUser,
            @RequestBody List<CompanyImportRow> rows) {
        CompanyImportResult result = companyService.importCompanies(rows, currentUser);
        return ResponseEntity.ok(ApiResponse.success(result, "Company import processed successfully"));
    }
}
