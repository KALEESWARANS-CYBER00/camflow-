package com.camflow.user.service;

import com.camflow.audit.service.AuditLogService;
import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.enums.AccountStatus;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.*;
import com.camflow.profile.model.ManagerProfile;
import com.camflow.profile.model.MemberProfile;
import com.camflow.profile.repository.ManagerProfileRepository;
import com.camflow.profile.repository.MemberProfileRepository;
import com.camflow.user.dto.UserDto;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final ManagerProfileRepository managerProfileRepository;
    private final MemberProfileRepository memberProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuditLogService auditLogService;

    public List<UserDto> getUsersByOrganization(String orgId, User currentUser) {
        if (!orgId.equals(currentUser.getOrganizationId())) {
            throw new AccessDeniedException("Multi-tenant restriction: Cannot view users of another organization");
        }

        return userRepository.findByOrganizationId(orgId).stream()
                .map(this::mapToUserDto)
                .toList();
    }

    public UserDto getUserById(String userId, User currentUser) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + userId));

        if (currentUser.getOrganizationId() != null
                && !currentUser.getOrganizationId().equals(user.getOrganizationId())) {
            throw new AccessDeniedException("Multi-tenant restriction: Access denied");
        }

        return mapToUserDto(user);
    }

    @Transactional
    public UserDto createManager(String name, String email, String rawPassword, String mobile, String designation,
            User currentUser) {
        if (currentUser.getRole() != UserRole.ORG_ADMIN) {
            throw new AccessDeniedException("Only ORG_ADMIN can create manager accounts");
        }

        if (userRepository.existsByEmail(email)) {
            throw new DuplicateResourceException("User already exists with email: " + email);
        }

        User managerUser = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(rawPassword))
                .role(UserRole.ORG_MANAGER)
                .organizationId(currentUser.getOrganizationId())
                .accountStatus(AccountStatus.ACTIVE)
                .emailVerified(true)
                .build();

        User savedUser = userRepository.save(managerUser);

        ManagerProfile managerProfile = ManagerProfile.builder()
                .userId(savedUser.getId())
                .organizationId(currentUser.getOrganizationId())
                .name(name)
                .email(email)
                .mobileNumber(mobile)
                .designation(designation)
                .role("ORG_MANAGER")
                .build();

        ManagerProfile savedProfile = managerProfileRepository.save(managerProfile);
        savedUser.setProfileId(savedProfile.getId());
        userRepository.save(savedUser);

        auditLogService.logEvent(currentUser.getId(), currentUser.getEmail(), currentUser.getOrganizationId(),
                "MANAGER_CREATED", "USER", savedUser.getId(), "Created manager: " + email);

        return mapToUserDto(savedUser);
    }

    @Transactional
    public UserDto createMember(String name, String email, String rawPassword, String mobile, String assignedManagerId,
            User currentUser) {
        if (currentUser.getRole() != UserRole.ORG_ADMIN && currentUser.getRole() != UserRole.ORG_MANAGER) {
            throw new AccessDeniedException("Only ORG_ADMIN or ORG_MANAGER can create member accounts");
        }

        if (userRepository.existsByEmail(email)) {
            throw new DuplicateResourceException("User already exists with email: " + email);
        }

        User memberUser = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(rawPassword))
                .role(UserRole.ORG_MEMBER)
                .organizationId(currentUser.getOrganizationId())
                .accountStatus(AccountStatus.ACTIVE)
                .emailVerified(true)
                .build();

        User savedUser = userRepository.save(memberUser);

        MemberProfile memberProfile = MemberProfile.builder()
                .userId(savedUser.getId())
                .organizationId(currentUser.getOrganizationId())
                .name(name)
                .email(email)
                .mobileNumber(mobile)
                .role("ORG_MEMBER")
                .assignedManagerId(assignedManagerId)
                .build();

        MemberProfile savedProfile = memberProfileRepository.save(memberProfile);
        savedUser.setProfileId(savedProfile.getId());
        userRepository.save(savedUser);

        auditLogService.logEvent(currentUser.getId(), currentUser.getEmail(), currentUser.getOrganizationId(),
                "MEMBER_CREATED", "USER", savedUser.getId(), "Created member: " + email);

        return mapToUserDto(savedUser);
    }

    @Transactional
    public MemberProfile assignMemberToManager(String memberUserId, String managerUserId, User currentUser) {
        if (currentUser.getRole() != UserRole.ORG_ADMIN && currentUser.getRole() != UserRole.ORG_MANAGER) {
            throw new AccessDeniedException("Only ORG_ADMIN or ORG_MANAGER can assign members to managers");
        }

        MemberProfile memberProfile = memberProfileRepository.findByUserId(memberUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Member profile not found for user: " + memberUserId));

        if (!memberProfile.getOrganizationId().equals(currentUser.getOrganizationId())) {
            throw new AccessDeniedException("Multi-tenant restriction: Cannot modify member of another organization");
        }

        memberProfile.setAssignedManagerId(managerUserId);
        MemberProfile updated = memberProfileRepository.save(memberProfile);

        auditLogService.logEvent(currentUser.getId(), currentUser.getEmail(), currentUser.getOrganizationId(),
                "MEMBER_ASSIGNED", "MEMBER_PROFILE", memberProfile.getId(),
                "Assigned member " + memberUserId + " to manager " + managerUserId);

        return updated;
    }

    @Transactional
    public UserDto assignRole(String targetUserId, UserRole newRole, User currentUser) {
        // Section 2 Rule: Never allow a user to change their own role.
        if (currentUser.getId().equals(targetUserId)) {
            throw new BadRequestException("Users are not permitted to change their own role");
        }

        if (currentUser.getRole() != UserRole.ORG_ADMIN) {
            throw new AccessDeniedException("Only ORG_ADMIN can perform administrative role changes");
        }

        User targetUser = userRepository.findById(targetUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + targetUserId));

        if (!currentUser.getOrganizationId().equals(targetUser.getOrganizationId())) {
            throw new AccessDeniedException(
                    "Multi-tenant restriction: Cannot modify role of user in another organization");
        }

        UserRole oldRole = targetUser.getRole();
        targetUser.setRole(newRole);
        User saved = userRepository.save(targetUser);

        auditLogService.logEvent(currentUser.getId(), currentUser.getEmail(), currentUser.getOrganizationId(),
                "ROLE_CHANGED", "USER", targetUserId,
                "Changed role of " + targetUser.getEmail() + " from " + oldRole + " to " + newRole);

        return mapToUserDto(saved);
    }

    public UserDto mapToUserDto(User user) {
        String managerId = null;
        if (user.getRole() == UserRole.ORG_MEMBER) {
            managerId = memberProfileRepository.findByUserId(user.getId())
                    .map(MemberProfile::getAssignedManagerId)
                    .orElse(null);
        }

        return UserDto.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole())
                .organizationId(user.getOrganizationId())
                .campusId(user.getCampusId())
                .profileId(user.getProfileId())
                .assignedManagerId(managerId)
                .accountStatus(user.getAccountStatus())
                .emailVerified(user.isEmailVerified())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}
