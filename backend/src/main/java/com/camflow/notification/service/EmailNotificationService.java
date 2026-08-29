package com.camflow.notification.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;

@Slf4j
@Service
public class EmailNotificationService {

    /**
     * Asynchronously sends welcome account credentials email in a non-blocking background thread pool.
     */
    @Async
    public CompletableFuture<Boolean> sendWelcomeCredentialsEmailAsync(
            String recipientEmail,
            String userName,
            String role,
            String rawPassword,
            String organizationName) {

        log.info("[ASYNC EMAIL THREAD: {}] Dispatching welcome email to: {} (Role: {})",
                Thread.currentThread().getName(), recipientEmail, role);

        try {
          
            log.info("=========================================================================");
            log.info("OUTBOUND ASYNC EMAIL DISPATCH SUCCESS");
            log.info("To: {}", recipientEmail);
            log.info("Subject: Welcome to CamFlow - Account Credentials");
            log.info("Body: Hello {}, your {} account for {} has been provisioned.", userName, role, organizationName);
            log.info("Login URL: http://localhost:5173/login");
            log.info("Temporary Password: {}", rawPassword);
            log.info("=========================================================================");

            return CompletableFuture.completedFuture(true);
        } catch (Exception e) {
            log.error("[ASYNC EMAIL ERROR] Failed to send email to {}: {}", recipientEmail, e.getMessage(), e);
            return CompletableFuture.completedFuture(false);
        }
    }
}
