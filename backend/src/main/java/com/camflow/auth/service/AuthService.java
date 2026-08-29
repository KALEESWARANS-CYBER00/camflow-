package com.camflow.auth.service;

import com.camflow.audit.service.AuditLogService;
import com.camflow.auth.dto.*;
import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ProfileCompletionResult;
import com.camflow.common.enums.AccountStatus;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.*;
import com.camflow.profile.model.*;
import com.camflow.profile.repository.*;
import com.camflow.profile.service.ProfileCompletionEngine;
import com.camflow.profile.service.ProfileService;
import com.camflow.user.dto.UserDto;
import com.camflow.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

import com.camflow.user.model.AccessRequest;
import com.camflow.user.repository.AccessRequestRepository;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final AdminProfileRepository adminProfileRepository;
    private final ManagerProfileRepository managerProfileRepository;
    private final MemberProfileRepository memberProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final AccessRequestRepository accessRequestRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final ProfileService profileService;
    private final UserService userService;
    private final ProfileCompletionEngine completionEngine;
    private final AuditLogService auditLogService;

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            throw new DuplicateResourceException("An account with email " + req.getEmail() + " already exists.");
        }

        AccountStatus initialStatus = AccountStatus.ACTIVE;
        if (req.getRole() == UserRole.STUDENT) {
            initialStatus = AccountStatus.PENDING_VERIFICATION;
        }

        User user = User.builder()
                .email(req.getEmail())
                .passwordHash(passwordEncoder.encode(req.getPassword()))
                .role(req.getRole())
                .organizationId(req.getOrganizationId() != null ? req.getOrganizationId() : "RGU_MAIN")
                .campusId(req.getCampusId() != null ? req.getCampusId() : "Rathinam Tech Zone Campus")
                .accountStatus(initialStatus)
                .emailVerified(true)
                .build();

        User savedUser = userRepository.save(user);
        String profileId = null;

        switch (req.getRole()) {
            case STUDENT:
                // Imported Student Support check: organizationId + rollNumber lookup
                Optional<StudentProfile> existingImported = Optional.empty();
                if (req.getOrganizationId() != null && req.getRollNumber() != null) {
                    existingImported = studentProfileRepository
                            .findByOrganizationIdAndRollNumber(req.getOrganizationId(), req.getRollNumber());
                }

                StudentProfile studentProfile;
                if (existingImported.isPresent()) {
                    studentProfile = existingImported.get();
                    studentProfile.setUserId(savedUser.getId());
                    if (req.getName() != null) studentProfile.setName(req.getName());
                    if (req.getEmail() != null) studentProfile.setEmail(req.getEmail());
                    // If student was pre-imported by admin, set account active immediately
                    savedUser.setAccountStatus(AccountStatus.ACTIVE);
                    userRepository.save(savedUser);
                } else {
                    studentProfile = StudentProfile.builder()
                            .userId(savedUser.getId())
                            .organizationId(req.getOrganizationId() != null ? req.getOrganizationId() : "RGU_MAIN")
                            .name(req.getName())
                            .email(req.getEmail())
                            .rollNumber(req.getRollNumber())
                            .department(req.getDepartment() != null ? req.getDepartment() : "Computer Science & Engineering")
                            .graduationYear(req.getGraduationYear() != null ? req.getGraduationYear() : 2026)
                            .mobileNumber(req.getMobileNumber())
                            .build();

                    // Create pending access request for Org Admin approval
                    AccessRequest request = AccessRequest.builder()
                            .organizationId(req.getOrganizationId() != null ? req.getOrganizationId() : "RGU_MAIN")
                            .campusId(req.getCampusId() != null ? req.getCampusId() : "Rathinam Tech Zone Campus")
                            .studentName(req.getName() != null ? req.getName() : "Student Candidate")
                            .email(req.getEmail())
                            .rollNumber(req.getRollNumber())
                            .department(req.getDepartment() != null ? req.getDepartment() : "Computer Science & Engineering")
                            .status("PENDING")
                            .build();
                    accessRequestRepository.save(request);
                }
                StudentProfile savedStudentProfile = studentProfileRepository.save(studentProfile);
                profileId = savedStudentProfile.getId();
                break;


            case ORG_ADMIN:
                AdminProfile adminProfile = AdminProfile.builder()
                        .userId(savedUser.getId())
                        .organizationId(req.getOrganizationId())
                        .name(req.getName())
                        .email(req.getEmail())
                        .mobileNumber(req.getMobileNumber())
                        .build();
                AdminProfile savedAdminProfile = adminProfileRepository.save(adminProfile);
                profileId = savedAdminProfile.getId();
                break;

            case ORG_MANAGER:
                ManagerProfile managerProfile = ManagerProfile.builder()
                        .userId(savedUser.getId())
                        .organizationId(req.getOrganizationId())
                        .name(req.getName())
                        .email(req.getEmail())
                        .mobileNumber(req.getMobileNumber())
                        .designation(req.getDesignation())
                        .role("ORG_MANAGER")
                        .build();
                ManagerProfile savedManagerProfile = managerProfileRepository.save(managerProfile);
                profileId = savedManagerProfile.getId();
                break;

            case ORG_MEMBER:
                MemberProfile memberProfile = MemberProfile.builder()
                        .userId(savedUser.getId())
                        .organizationId(req.getOrganizationId())
                        .name(req.getName())
                        .email(req.getEmail())
                        .mobileNumber(req.getMobileNumber())
                        .assignedManagerId(req.getAssignedManagerId())
                        .role("ORG_MEMBER")
                        .build();
                MemberProfile savedMemberProfile = memberProfileRepository.save(memberProfile);
                profileId = savedMemberProfile.getId();
                break;

            case RECRUITER:
                RecruiterProfile recruiterProfile = RecruiterProfile.builder()
                        .userId(savedUser.getId())
                        .name(req.getName())
                        .email(req.getEmail())
                        .mobileNumber(req.getMobileNumber())
                        .company(req.getCompany())
                        .designation(req.getDesignation())
                        .role("RECRUITER")
                        .build();
                RecruiterProfile savedRecruiterProfile = recruiterProfileRepository.save(recruiterProfile);
                profileId = savedRecruiterProfile.getId();
                break;
        }

        savedUser.setProfileId(profileId);
        savedUser = userRepository.save(savedUser);

        String token = jwtService.generateToken(savedUser);
        ProfileCompletionResult completion = profileService.getCompletionForUser(savedUser);

        auditLogService.logEvent(savedUser.getId(), savedUser.getEmail(), savedUser.getOrganizationId(),
                "USER_REGISTERED", "USER", savedUser.getId(), "Registered new " + req.getRole() + " user: " + savedUser.getEmail());

        return AuthResponse.builder()
                .token(token)
                .user(userService.mapToUserDto(savedUser))
                .profileCompletion(completion)
                .build();
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));

        if (!passwordEncoder.matches(req.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email or password.");
        }

        if (user.getAccountStatus() == AccountStatus.SUSPENDED) {
            throw new AccessDeniedException("Account has been suspended. Please contact system administrator.");
        }

        String token = jwtService.generateToken(user);
        ProfileCompletionResult completion = profileService.getCompletionForUser(user);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "USER_LOGIN", "USER", user.getId(), "User logged in successfully");

        return AuthResponse.builder()
                .token(token)
                .user(userService.mapToUserDto(user))
                .profileCompletion(completion)
                .build();
    }

    public String forgotPassword(ForgotPasswordRequest req) {
        userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("No account found with email: " + req.getEmail()));

        // Forgot Password Architecture Placeholder logic
        return "Password reset token sent to " + req.getEmail() + ". (Simulated in development mode)";
    }

    public String resetPassword(ResetPasswordRequest req) {
        User user = userRepository.findByEmail(req.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("No account found with email: " + req.getEmail()));

        user.setPasswordHash(passwordEncoder.encode(req.getNewPassword()));
        userRepository.save(user);

        auditLogService.logEvent(user.getId(), user.getEmail(), user.getOrganizationId(),
                "PASSWORD_RESET", "USER", user.getId(), "Password was reset");

        return "Password has been successfully updated.";
    }
}
