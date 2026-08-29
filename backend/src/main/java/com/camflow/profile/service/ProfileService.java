package com.camflow.profile.service;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ProfileCompletionResult;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.*;
import com.camflow.profile.model.*;
import com.camflow.profile.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final StudentProfileRepository studentProfileRepository;
    private final AdminProfileRepository adminProfileRepository;
    private final ManagerProfileRepository managerProfileRepository;
    private final MemberProfileRepository memberProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final UserRepository userRepository;
    private final ProfileCompletionEngine completionEngine;

    public Map<String, Object> getProfileForUser(User user) {
        Map<String, Object> response = new HashMap<>();
        response.put("role", user.getRole());

        switch (user.getRole()) {
            case STUDENT:
                StudentProfile studentProfile = studentProfileRepository.findByUserId(user.getId())
                        .orElseGet(() -> createDefaultStudentProfile(user));
                response.put("profile", studentProfile);
                response.put("completion", completionEngine.calculateStudentCompletion(studentProfile));
                break;

            case ORG_ADMIN:
                AdminProfile adminProfile = adminProfileRepository.findByUserId(user.getId())
                        .orElseGet(() -> createDefaultAdminProfile(user));
                response.put("profile", adminProfile);
                response.put("completion", completionEngine.calculateAdminCompletion(adminProfile));
                break;

            case ORG_MANAGER:
                ManagerProfile managerProfile = managerProfileRepository.findByUserId(user.getId())
                        .orElseGet(() -> createDefaultManagerProfile(user));
                response.put("profile", managerProfile);
                response.put("completion", completionEngine.calculateManagerCompletion(managerProfile));
                break;

            case ORG_MEMBER:
                MemberProfile memberProfile = memberProfileRepository.findByUserId(user.getId())
                        .orElseGet(() -> createDefaultMemberProfile(user));
                response.put("profile", memberProfile);
                response.put("completion", completionEngine.calculateMemberCompletion(memberProfile));
                break;

            case RECRUITER:
                RecruiterProfile recruiterProfile = recruiterProfileRepository.findByUserId(user.getId())
                        .orElseGet(() -> createDefaultRecruiterProfile(user));
                response.put("profile", recruiterProfile);
                response.put("completion", completionEngine.calculateRecruiterCompletion(recruiterProfile));
                break;
        }

        return response;
    }

    public Map<String, Object> getStudentProfileById(User currentUser, String studentId) {
        StudentProfile studentProfile = studentProfileRepository.findById(studentId)
                .or(() -> studentProfileRepository.findByUserId(studentId))
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found: " + studentId));

        if (currentUser.getOrganizationId() != null &&
            !currentUser.getOrganizationId().equals(studentProfile.getOrganizationId())) {
            throw new AccessDeniedException("You are not authorized to view student profiles outside your organization.");
        }

        if (currentUser.getRole() != UserRole.ORG_ADMIN &&
            currentUser.getRole() != UserRole.ORG_MANAGER &&
            !currentUser.getId().equals(studentProfile.getUserId())) {
            throw new AccessDeniedException("Only ORG_ADMIN or ORG_MANAGER can access student profiles.");
        }

        Map<String, Object> response = new HashMap<>();
        response.put("profile", studentProfile);
        response.put("completion", completionEngine.calculateStudentCompletion(studentProfile));
        return response;
    }

    public java.util.List<StudentProfile> getStudentsForOrg(String organizationId) {
        if (organizationId == null || organizationId.isBlank()) {
            return studentProfileRepository.findAll();
        }
        java.util.List<StudentProfile> list = studentProfileRepository.findByOrganizationId(organizationId);
        if (list == null || list.isEmpty()) {
            return studentProfileRepository.findAll();
        }
        return list;
    }

    public ProfileCompletionResult getCompletionForUser(User user) {
        switch (user.getRole()) {
            case STUDENT:
                StudentProfile studentProfile = studentProfileRepository.findByUserId(user.getId()).orElse(null);
                return completionEngine.calculateStudentCompletion(studentProfile);
            case ORG_ADMIN:
                AdminProfile adminProfile = adminProfileRepository.findByUserId(user.getId()).orElse(null);
                return completionEngine.calculateAdminCompletion(adminProfile);
            case ORG_MANAGER:
                ManagerProfile managerProfile = managerProfileRepository.findByUserId(user.getId()).orElse(null);
                return completionEngine.calculateManagerCompletion(managerProfile);
            case ORG_MEMBER:
                MemberProfile memberProfile = memberProfileRepository.findByUserId(user.getId()).orElse(null);
                return completionEngine.calculateMemberCompletion(memberProfile);
            case RECRUITER:
                RecruiterProfile recruiterProfile = recruiterProfileRepository.findByUserId(user.getId()).orElse(null);
                return completionEngine.calculateRecruiterCompletion(recruiterProfile);
            default:
                throw new BadRequestException("Unknown user role");
        }
    }

    @Transactional
    public Map<String, Object> updateStudentProfile(User user, StudentProfile updated) {
        StudentProfile existing = studentProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> createDefaultStudentProfile(user));

        if (updated.getRollNumber() != null) existing.setRollNumber(updated.getRollNumber());
        if (updated.getName() != null) existing.setName(updated.getName());
        if (updated.getDepartment() != null) existing.setDepartment(updated.getDepartment());
        if (updated.getGraduationYear() != null) existing.setGraduationYear(updated.getGraduationYear());
        if (updated.getEmail() != null) existing.setEmail(updated.getEmail());
        if (updated.getMobileNumber() != null) existing.setMobileNumber(updated.getMobileNumber());
        if (updated.getUgCgpa() != null) existing.setUgCgpa(updated.getUgCgpa());
        if (updated.getSslcPercentage() != null) existing.setSslcPercentage(updated.getSslcPercentage());
        if (updated.getHscPercentage() != null) existing.setHscPercentage(updated.getHscPercentage());

        // Optional fields
        if (updated.getGender() != null) existing.setGender(updated.getGender());
        if (updated.getHostelOrDayScholar() != null) existing.setHostelOrDayScholar(updated.getHostelOrDayScholar());
        if (updated.getPgCgpa() != null) existing.setPgCgpa(updated.getPgCgpa());
        if (updated.getGithub() != null) existing.setGithub(updated.getGithub());
        if (updated.getLinkedin() != null) existing.setLinkedin(updated.getLinkedin());
        if (updated.getPortfolio() != null) existing.setPortfolio(updated.getPortfolio());
        if (updated.getResumeLink() != null) existing.setResumeLink(updated.getResumeLink());
        if (updated.getSelfIntroLink() != null) existing.setSelfIntroLink(updated.getSelfIntroLink());
        if (updated.getPhotoLink() != null) existing.setPhotoLink(updated.getPhotoLink());

        StudentProfile saved = studentProfileRepository.save(existing);
        user.setProfileId(saved.getId());
        userRepository.save(user);

        return getProfileForUser(user);
    }

    @Transactional
    public Map<String, Object> updateAdminProfile(User user, AdminProfile updated) {
        AdminProfile existing = adminProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> createDefaultAdminProfile(user));

        if (updated.getName() != null) existing.setName(updated.getName());
        if (updated.getEmail() != null) existing.setEmail(updated.getEmail());
        if (updated.getMobileNumber() != null) existing.setMobileNumber(updated.getMobileNumber());
        if (updated.getPhotoLink() != null) existing.setPhotoLink(updated.getPhotoLink());
        if (updated.getDesignation() != null) existing.setDesignation(updated.getDesignation());
        if (updated.getBio() != null) existing.setBio(updated.getBio());
        if (updated.getLinkedin() != null) existing.setLinkedin(updated.getLinkedin());

        AdminProfile saved = adminProfileRepository.save(existing);
        user.setProfileId(saved.getId());
        userRepository.save(user);

        return getProfileForUser(user);
    }

    @Transactional
    public Map<String, Object> updateManagerProfile(User user, ManagerProfile updated) {
        ManagerProfile existing = managerProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> createDefaultManagerProfile(user));

        if (updated.getName() != null) existing.setName(updated.getName());
        if (updated.getEmail() != null) existing.setEmail(updated.getEmail());
        if (updated.getMobileNumber() != null) existing.setMobileNumber(updated.getMobileNumber());
        if (updated.getPhotoLink() != null) existing.setPhotoLink(updated.getPhotoLink());
        if (updated.getDesignation() != null) existing.setDesignation(updated.getDesignation());
        if (updated.getBio() != null) existing.setBio(updated.getBio());
        if (updated.getLinkedin() != null) existing.setLinkedin(updated.getLinkedin());

        ManagerProfile saved = managerProfileRepository.save(existing);
        user.setProfileId(saved.getId());
        userRepository.save(user);

        return getProfileForUser(user);
    }

    @Transactional
    public Map<String, Object> updateMemberProfile(User user, MemberProfile updated) {
        MemberProfile existing = memberProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> createDefaultMemberProfile(user));

        if (updated.getName() != null) existing.setName(updated.getName());
        if (updated.getEmail() != null) existing.setEmail(updated.getEmail());
        if (updated.getMobileNumber() != null) existing.setMobileNumber(updated.getMobileNumber());
        if (updated.getAssignedManagerId() != null) existing.setAssignedManagerId(updated.getAssignedManagerId());
        if (updated.getPhotoLink() != null) existing.setPhotoLink(updated.getPhotoLink());
        if (updated.getDesignation() != null) existing.setDesignation(updated.getDesignation());
        if (updated.getBio() != null) existing.setBio(updated.getBio());
        if (updated.getLinkedin() != null) existing.setLinkedin(updated.getLinkedin());

        MemberProfile saved = memberProfileRepository.save(existing);
        user.setProfileId(saved.getId());
        userRepository.save(user);

        return getProfileForUser(user);
    }

    @Transactional
    public Map<String, Object> updateRecruiterProfile(User user, RecruiterProfile updated) {
        RecruiterProfile existing = recruiterProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> createDefaultRecruiterProfile(user));

        if (updated.getName() != null) existing.setName(updated.getName());
        if (updated.getEmail() != null) existing.setEmail(updated.getEmail());
        if (updated.getMobileNumber() != null) existing.setMobileNumber(updated.getMobileNumber());
        if (updated.getDesignation() != null) existing.setDesignation(updated.getDesignation());
        if (updated.getCompany() != null) existing.setCompany(updated.getCompany());
        if (updated.getPhotoLink() != null) existing.setPhotoLink(updated.getPhotoLink());
        if (updated.getLinkedin() != null) existing.setLinkedin(updated.getLinkedin());
        if (updated.getBio() != null) existing.setBio(updated.getBio());

        RecruiterProfile saved = recruiterProfileRepository.save(existing);
        user.setProfileId(saved.getId());
        userRepository.save(user);

        return getProfileForUser(user);
    }

    private StudentProfile createDefaultStudentProfile(User user) {
        StudentProfile p = StudentProfile.builder()
                .userId(user.getId())
                .organizationId(user.getOrganizationId())
                .email(user.getEmail())
                .build();
        return studentProfileRepository.save(p);
    }

    private AdminProfile createDefaultAdminProfile(User user) {
        AdminProfile p = AdminProfile.builder()
                .userId(user.getId())
                .organizationId(user.getOrganizationId())
                .email(user.getEmail())
                .build();
        return adminProfileRepository.save(p);
    }

    private ManagerProfile createDefaultManagerProfile(User user) {
        ManagerProfile p = ManagerProfile.builder()
                .userId(user.getId())
                .organizationId(user.getOrganizationId())
                .email(user.getEmail())
                .role("ORG_MANAGER")
                .build();
        return managerProfileRepository.save(p);
    }

    private MemberProfile createDefaultMemberProfile(User user) {
        MemberProfile p = MemberProfile.builder()
                .userId(user.getId())
                .organizationId(user.getOrganizationId())
                .email(user.getEmail())
                .role("ORG_MEMBER")
                .build();
        return memberProfileRepository.save(p);
    }

    private RecruiterProfile createDefaultRecruiterProfile(User user) {
        RecruiterProfile p = RecruiterProfile.builder()
                .userId(user.getId())
                .email(user.getEmail())
                .role("RECRUITER")
                .build();
        return recruiterProfileRepository.save(p);
    }
}
