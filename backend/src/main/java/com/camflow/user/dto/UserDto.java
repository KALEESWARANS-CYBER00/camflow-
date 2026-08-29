package com.camflow.user.dto;

import com.camflow.common.enums.AccountStatus;
import com.camflow.common.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserDto {
    private String id;
    private String email;
    private UserRole role;
    private String organizationId;
    private String campusId;
    private String profileId;
    private String assignedManagerId;
    private AccountStatus accountStatus;
    private boolean emailVerified;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
