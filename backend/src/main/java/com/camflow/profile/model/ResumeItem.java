package com.camflow.profile.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResumeItem {
    private String id;
    private String title;
    private String url;
    private String role;
    private boolean isDefault;
    @Builder.Default
    private Instant createdAt = Instant.now();
}
