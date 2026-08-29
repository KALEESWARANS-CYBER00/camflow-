package com.camflow.chat.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SendMessageRequest {
    private String conversationId;
    private String recipientUserId;
    private String content;
    private String entityType; // "JOB", "COMPANY", "DRIVE", "CANDIDATE"
    private String entityId;
    private String entityTitle;
    private String entitySubtext;
    private List<String> attachments;
}
