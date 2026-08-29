package com.camflow.auth.dto;

import com.camflow.common.enums.UserRole;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotNull(message = "Role is required")
    private UserRole role;

    @NotBlank(message = "Name is required")
    private String name;

    // Optional or Role-specific fields during registration
    private String organizationId;
    private String campusId;
    private String rollNumber;
    private String department;
    private Integer graduationYear;
    private String mobileNumber;
    
    // Recruiter fields
    private String company;
    private String designation;

    // Member fields
    private String assignedManagerId;
}
