package com.camflow.common.dto;

import com.camflow.common.enums.ProfileStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProfileCompletionResult {
    private int percentage;
    private ProfileStatus status;
    private List<String> missingRequiredFields;
    private int completedRequiredCount;
    private int totalRequiredCount;
}
