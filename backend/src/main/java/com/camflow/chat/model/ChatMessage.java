package com.camflow.chat.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "chat_messages")
public class ChatMessage {
    @Id
    private String id;
    private String conversationId;
    private String organizationId;
    private String senderId;
    private String senderEmail;
    private String senderRole;
    private String recipientId;
    private String content;

    // Entity Reference (Business Context: Job, Company, Drive, Candidate)
    private String entityType; // "JOB", "COMPANY", "DRIVE", "CANDIDATE"
    private String entityId;
    private String entityTitle;
    private String entitySubtext;

    private List<String> attachments;
    private boolean read;
    private LocalDateTime createdAt;
}
