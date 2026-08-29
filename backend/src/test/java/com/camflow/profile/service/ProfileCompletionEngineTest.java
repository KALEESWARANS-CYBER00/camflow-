package com.camflow.profile.service;

import com.camflow.common.dto.ProfileCompletionResult;
import com.camflow.common.enums.ProfileStatus;
import com.camflow.profile.model.StudentProfile;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class ProfileCompletionEngineTest {

    private ProfileCompletionEngine engine;

    @BeforeEach
    void setUp() {
        engine = new ProfileCompletionEngine();
    }

    @Test
    void testCalculateStudentCompletion_Incomplete() {
        StudentProfile profile = StudentProfile.builder()
                .rollNumber("21CS001")
                .name("Arun")
                .department("CSE")
                .graduationYear(2026)
                .email("arun@test.com")
                .build(); // missing mobileNumber, ugCgpa, sslcPercentage, hscPercentage

        ProfileCompletionResult result = engine.calculateStudentCompletion(profile);

        assertEquals(ProfileStatus.INCOMPLETE, result.getStatus());
        assertTrue(result.getPercentage() < 100);
        assertTrue(result.getMissingRequiredFields().contains("mobileNumber"));
        assertTrue(result.getMissingRequiredFields().contains("ugCgpa"));
    }

    @Test
    void testCalculateStudentCompletion_Complete() {
        StudentProfile profile = StudentProfile.builder()
                .rollNumber("21CS001")
                .name("Arun")
                .department("CSE")
                .graduationYear(2026)
                .email("arun@test.com")
                .mobileNumber("+919876543210")
                .ugCgpa(8.5)
                .sslcPercentage(90.0)
                .hscPercentage(88.0)
                .build();

        ProfileCompletionResult result = engine.calculateStudentCompletion(profile);

        assertEquals(ProfileStatus.COMPLETE, result.getStatus());
        assertEquals(100, result.getPercentage());
        assertTrue(result.getMissingRequiredFields().isEmpty());
    }
}
