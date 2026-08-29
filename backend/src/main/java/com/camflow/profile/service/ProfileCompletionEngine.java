package com.camflow.profile.service;

import com.camflow.common.dto.ProfileCompletionResult;
import com.camflow.common.enums.ProfileStatus;
import com.camflow.common.enums.UserRole;
import com.camflow.profile.model.*;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProfileCompletionEngine {

    public ProfileCompletionResult calculateStudentCompletion(StudentProfile profile) {
        if (profile == null) {
            return emptyResult(List.of("rollNumber", "name", "department", "graduationYear", "email", "mobileNumber", "ugCgpa", "sslcPercentage", "hscPercentage"));
        }

        List<String> missing = new ArrayList<>();
        int total = 9;
        int completed = 0;

        if (isNotBlank(profile.getRollNumber())) completed++; else missing.add("rollNumber");
        if (isNotBlank(profile.getName())) completed++; else missing.add("name");
        if (isNotBlank(profile.getDepartment())) completed++; else missing.add("department");
        if (profile.getGraduationYear() != null && profile.getGraduationYear() > 0) completed++; else missing.add("graduationYear");
        if (isNotBlank(profile.getEmail())) completed++; else missing.add("email");
        if (isNotBlank(profile.getMobileNumber())) completed++; else missing.add("mobileNumber");
        if (profile.getUgCgpa() != null && profile.getUgCgpa() > 0) completed++; else missing.add("ugCgpa");
        if (profile.getSslcPercentage() != null && profile.getSslcPercentage() > 0) completed++; else missing.add("sslcPercentage");
        if (profile.getHscPercentage() != null && profile.getHscPercentage() > 0) completed++; else missing.add("hscPercentage");

        int percentage = (int) Math.round(((double) completed / total) * 100);
        ProfileStatus status = (completed == total) ? ProfileStatus.COMPLETE : ProfileStatus.INCOMPLETE;

        return ProfileCompletionResult.builder()
                .percentage(percentage)
                .status(status)
                .missingRequiredFields(missing)
                .completedRequiredCount(completed)
                .totalRequiredCount(total)
                .build();
    }

    public ProfileCompletionResult calculateAdminCompletion(AdminProfile profile) {
        if (profile == null) {
            return emptyResult(List.of("name", "email", "mobileNumber", "organizationId"));
        }

        List<String> missing = new ArrayList<>();
        int total = 4;
        int completed = 0;

        if (isNotBlank(profile.getName())) completed++; else missing.add("name");
        if (isNotBlank(profile.getEmail())) completed++; else missing.add("email");
        if (isNotBlank(profile.getMobileNumber())) completed++; else missing.add("mobileNumber");
        if (isNotBlank(profile.getOrganizationId())) completed++; else missing.add("organizationId");

        int percentage = (int) Math.round(((double) completed / total) * 100);
        ProfileStatus status = (completed == total) ? ProfileStatus.COMPLETE : ProfileStatus.INCOMPLETE;

        return ProfileCompletionResult.builder()
                .percentage(percentage)
                .status(status)
                .missingRequiredFields(missing)
                .completedRequiredCount(completed)
                .totalRequiredCount(total)
                .build();
    }

    public ProfileCompletionResult calculateManagerCompletion(ManagerProfile profile) {
        if (profile == null) {
            return emptyResult(List.of("name", "email", "mobileNumber", "organizationId", "role"));
        }

        List<String> missing = new ArrayList<>();
        int total = 5;
        int completed = 0;

        if (isNotBlank(profile.getName())) completed++; else missing.add("name");
        if (isNotBlank(profile.getEmail())) completed++; else missing.add("email");
        if (isNotBlank(profile.getMobileNumber())) completed++; else missing.add("mobileNumber");
        if (isNotBlank(profile.getOrganizationId())) completed++; else missing.add("organizationId");
        if (isNotBlank(profile.getRole())) completed++; else missing.add("role");

        int percentage = (int) Math.round(((double) completed / total) * 100);
        ProfileStatus status = (completed == total) ? ProfileStatus.COMPLETE : ProfileStatus.INCOMPLETE;

        return ProfileCompletionResult.builder()
                .percentage(percentage)
                .status(status)
                .missingRequiredFields(missing)
                .completedRequiredCount(completed)
                .totalRequiredCount(total)
                .build();
    }

    public ProfileCompletionResult calculateMemberCompletion(MemberProfile profile) {
        if (profile == null) {
            return emptyResult(List.of("name", "email", "mobileNumber", "organizationId", "role", "assignedManagerId"));
        }

        List<String> missing = new ArrayList<>();
        int total = 6;
        int completed = 0;

        if (isNotBlank(profile.getName())) completed++; else missing.add("name");
        if (isNotBlank(profile.getEmail())) completed++; else missing.add("email");
        if (isNotBlank(profile.getMobileNumber())) completed++; else missing.add("mobileNumber");
        if (isNotBlank(profile.getOrganizationId())) completed++; else missing.add("organizationId");
        if (isNotBlank(profile.getRole())) completed++; else missing.add("role");
        if (isNotBlank(profile.getAssignedManagerId())) completed++; else missing.add("assignedManagerId");

        int percentage = (int) Math.round(((double) completed / total) * 100);
        ProfileStatus status = (completed == total) ? ProfileStatus.COMPLETE : ProfileStatus.INCOMPLETE;

        return ProfileCompletionResult.builder()
                .percentage(percentage)
                .status(status)
                .missingRequiredFields(missing)
                .completedRequiredCount(completed)
                .totalRequiredCount(total)
                .build();
    }

    public ProfileCompletionResult calculateRecruiterCompletion(RecruiterProfile profile) {
        if (profile == null) {
            return emptyResult(List.of("name", "email", "mobileNumber", "designation", "company", "role"));
        }

        List<String> missing = new ArrayList<>();
        int total = 6;
        int completed = 0;

        if (isNotBlank(profile.getName())) completed++; else missing.add("name");
        if (isNotBlank(profile.getEmail())) completed++; else missing.add("email");
        if (isNotBlank(profile.getMobileNumber())) completed++; else missing.add("mobileNumber");
        if (isNotBlank(profile.getDesignation())) completed++; else missing.add("designation");
        if (isNotBlank(profile.getCompany())) completed++; else missing.add("company");
        if (isNotBlank(profile.getRole())) completed++; else missing.add("role");

        int percentage = (int) Math.round(((double) completed / total) * 100);
        ProfileStatus status = (completed == total) ? ProfileStatus.COMPLETE : ProfileStatus.INCOMPLETE;

        return ProfileCompletionResult.builder()
                .percentage(percentage)
                .status(status)
                .missingRequiredFields(missing)
                .completedRequiredCount(completed)
                .totalRequiredCount(total)
                .build();
    }

    private boolean isNotBlank(String str) {
        return str != null && !str.trim().isEmpty();
    }

    private ProfileCompletionResult emptyResult(List<String> requiredFields) {
        return ProfileCompletionResult.builder()
                .percentage(0)
                .status(ProfileStatus.INCOMPLETE)
                .missingRequiredFields(requiredFields)
                .completedRequiredCount(0)
                .totalRequiredCount(requiredFields.size())
                .build();
    }
}
