package com.camflow.auth.dto;

import com.camflow.common.dto.ProfileCompletionResult;
import com.camflow.user.dto.UserDto;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    private String token;
    private UserDto user;
    private ProfileCompletionResult profileCompletion;
}
