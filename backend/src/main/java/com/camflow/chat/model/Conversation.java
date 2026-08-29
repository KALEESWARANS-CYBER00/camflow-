package com.camflow.chat.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Document(collection = "conversations")
public class Conversation {
    @Id
    private String id;
    private String organizationId;
    private String conversationType; // "TEAM" or "RECRUITER"
    private String managerUserId;
    private String memberUserId;
    private String recruiterUserId;
    private String participantName;
    private String participantEmail;
    private String lastMessage;
    private LocalDateTime lastMessageTime;
    private int unreadCountManager;
    private int unreadCountParticipant;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
