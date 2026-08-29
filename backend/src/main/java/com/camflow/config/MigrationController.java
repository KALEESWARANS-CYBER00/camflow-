package com.camflow.config;

import com.camflow.common.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/migration")
@RequiredArgsConstructor
public class MigrationController {

    private final MigrationVerificationService verificationService;

    @GetMapping("/verify")
    public ResponseEntity<ApiResponse<DatabaseMigrationReport>> getMigrationReport() {
        DatabaseMigrationReport report = verificationService.runVerification();
        return ResponseEntity.ok(ApiResponse.success("MongoDB Atlas Migration Inspection Completed", report));
    }
}
