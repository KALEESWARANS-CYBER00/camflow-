package com.camflow.profile.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.dto.ProfileCompletionResult;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.profile.model.*;
import com.camflow.profile.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getProfile(@AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> profileData = profileService.getProfileForUser(user);
        return ResponseEntity.ok(ApiResponse.success(profileData));
    }

    @GetMapping("/completion")
    public ResponseEntity<ApiResponse<ProfileCompletionResult>> getProfileCompletion(@AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        ProfileCompletionResult completion = profileService.getCompletionForUser(user);
        return ResponseEntity.ok(ApiResponse.success(completion));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStudentProfileById(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String studentId) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> profileData = profileService.getStudentProfileById(user, studentId);
        return ResponseEntity.ok(ApiResponse.success(profileData));
    }

    @GetMapping("/students")
    public ResponseEntity<ApiResponse<java.util.List<StudentProfile>>> getStudentsForOrg(
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        if (user.getRole() != com.camflow.common.enums.UserRole.ORG_ADMIN &&
            user.getRole() != com.camflow.common.enums.UserRole.ORG_MANAGER) {
            throw new com.camflow.common.exception.CustomExceptions.AccessDeniedException("Only ORG_ADMIN or ORG_MANAGER can view organization students.");
        }
        java.util.List<StudentProfile> students = profileService.getStudentsForOrg(user.getOrganizationId());
        return ResponseEntity.ok(ApiResponse.success(students));
    }

    @PutMapping("/student")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateStudentProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody StudentProfile studentProfile) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> result = profileService.updateStudentProfile(user, studentProfile);
        return ResponseEntity.ok(ApiResponse.success("Student profile updated successfully", result));
    }

    @PutMapping("/admin")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateAdminProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody AdminProfile adminProfile) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> result = profileService.updateAdminProfile(user, adminProfile);
        return ResponseEntity.ok(ApiResponse.success("Admin profile updated successfully", result));
    }

    @PutMapping("/manager")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateManagerProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody ManagerProfile managerProfile) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> result = profileService.updateManagerProfile(user, managerProfile);
        return ResponseEntity.ok(ApiResponse.success("Manager profile updated successfully", result));
    }

    @PutMapping("/member")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateMemberProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody MemberProfile memberProfile) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> result = profileService.updateMemberProfile(user, memberProfile);
        return ResponseEntity.ok(ApiResponse.success("Member profile updated successfully", result));
    }

    @PutMapping("/recruiter")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateRecruiterProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody RecruiterProfile recruiterProfile) {
        User user = getUserFromPrincipal(principal);
        Map<String, Object> result = profileService.updateRecruiterProfile(user, recruiterProfile);
        return ResponseEntity.ok(ApiResponse.success("Recruiter profile updated successfully", result));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }
}
