package com.camflow.organization.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.organization.dto.OrganizationRequest;
import com.camflow.organization.dto.OrganizationResponse;
import com.camflow.organization.service.OrganizationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/organizations")
@RequiredArgsConstructor
public class OrganizationController {

    private final OrganizationService organizationService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<ApiResponse<OrganizationResponse>> createOrganization(
            @Valid @RequestBody OrganizationRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        OrganizationResponse response = organizationService.createOrganization(request, user);
        return ResponseEntity.ok(ApiResponse.success("Organization created successfully", response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<OrganizationResponse>> getOrganizationById(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        OrganizationResponse response = organizationService.getOrganizationById(id, user);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<OrganizationResponse>> updateOrganization(
            @PathVariable String id,
            @Valid @RequestBody OrganizationRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        OrganizationResponse response = organizationService.updateOrganization(id, request, user);
        return ResponseEntity.ok(ApiResponse.success("Organization updated successfully", response));
    }

    @GetMapping("/public/all")
    public ResponseEntity<ApiResponse<List<OrganizationResponse>>> getAllOrganizationsPublic() {
        List<OrganizationResponse> list = organizationService.getAllOrganizationsPublic();
        return ResponseEntity.ok(ApiResponse.success(list));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }
}
