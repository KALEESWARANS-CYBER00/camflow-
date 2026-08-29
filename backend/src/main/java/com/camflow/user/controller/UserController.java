package com.camflow.user.controller;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.dto.ApiResponse;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
import com.camflow.profile.model.MemberProfile;
import com.camflow.user.dto.UserDto;
import com.camflow.user.service.UserService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;

    @GetMapping("/organization/{orgId}")
    public ResponseEntity<ApiResponse<List<UserDto>>> getUsersByOrganization(
            @PathVariable String orgId,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        List<UserDto> users = userService.getUsersByOrganization(orgId, user);
        return ResponseEntity.ok(ApiResponse.success(users));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserDto>> getUserById(
            @PathVariable String id,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        UserDto userDto = userService.getUserById(id, user);
        return ResponseEntity.ok(ApiResponse.success(userDto));
    }

    @PostMapping("/create-manager")
    public ResponseEntity<ApiResponse<UserDto>> createManager(
            @RequestBody CreateUserRequest req,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        UserDto manager = userService.createManager(req.getName(), req.getEmail(), req.getPassword(), req.getMobile(), req.getDesignation(), user);
        return ResponseEntity.ok(ApiResponse.success("Manager created successfully", manager));
    }

    @PostMapping("/create-member")
    public ResponseEntity<ApiResponse<UserDto>> createMember(
            @RequestBody CreateUserRequest req,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        UserDto member = userService.createMember(req.getName(), req.getEmail(), req.getPassword(), req.getMobile(), req.getAssignedManagerId(), user);
        return ResponseEntity.ok(ApiResponse.success("Member created successfully", member));
    }

    @PutMapping("/{id}/assign-role")
    public ResponseEntity<ApiResponse<UserDto>> assignRole(
            @PathVariable String id,
            @RequestBody RoleAssignRequest req,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        UserDto updated = userService.assignRole(id, req.getRole(), user);
        return ResponseEntity.ok(ApiResponse.success("User role updated successfully", updated));
    }

    @PutMapping("/{id}/assign-manager")
    public ResponseEntity<ApiResponse<MemberProfile>> assignMemberToManager(
            @PathVariable String id,
            @RequestBody ManagerAssignRequest req,
            @AuthenticationPrincipal UserPrincipal principal) {
        User user = getUserFromPrincipal(principal);
        MemberProfile updated = userService.assignMemberToManager(id, req.getManagerUserId(), user);
        return ResponseEntity.ok(ApiResponse.success("Member assigned to manager successfully", updated));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        return userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + principal.getUserId()));
    }

    @Data
    public static class CreateUserRequest {
        private String name;
        private String email;
        private String password;
        private String mobile;
        private String designation;
        private String assignedManagerId;
    }

    @Data
    public static class RoleAssignRequest {
        private UserRole role;
    }

    @Data
    public static class ManagerAssignRequest {
        private String managerUserId;
    }
}
