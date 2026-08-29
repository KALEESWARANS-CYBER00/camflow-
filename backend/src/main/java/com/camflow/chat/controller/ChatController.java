package com.camflow.chat.controller;

import com.camflow.chat.dto.SendMessageRequest;
import com.camflow.chat.model.ChatMessage;
import com.camflow.chat.model.Conversation;
import com.camflow.chat.service.ChatService;
import com.camflow.common.dto.ApiResponse;
import com.camflow.auth.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/conversations")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @GetMapping("/team")
    public ResponseEntity<ApiResponse<List<Conversation>>> getTeamConversations(@AuthenticationPrincipal User currentUser) {
        List<Conversation> conversations = chatService.getTeamConversations(currentUser);
        return ResponseEntity.ok(ApiResponse.success(conversations));
    }

    @GetMapping("/recruiter")
    public ResponseEntity<ApiResponse<List<Conversation>>> getRecruiterConversations(@AuthenticationPrincipal User currentUser) {
        List<Conversation> conversations = chatService.getRecruiterConversations(currentUser);
        return ResponseEntity.ok(ApiResponse.success(conversations));
    }

    @PostMapping("/team/start/{memberUserId}")
    public ResponseEntity<ApiResponse<Conversation>> startTeamConversation(
            @AuthenticationPrincipal User currentUser,
            @PathVariable String memberUserId) {
        Conversation conversation = chatService.getOrCreateTeamConversation(currentUser, memberUserId);
        return ResponseEntity.ok(ApiResponse.success(conversation));
    }

    @GetMapping("/{conversationId}/messages")
    public ResponseEntity<ApiResponse<List<ChatMessage>>> getMessages(
            @AuthenticationPrincipal User currentUser,
            @PathVariable String conversationId) {
        List<ChatMessage> messages = chatService.getMessages(currentUser, conversationId);
        return ResponseEntity.ok(ApiResponse.success(messages));
    }

    @PostMapping("/message")
    public ResponseEntity<ApiResponse<ChatMessage>> sendMessage(
            @AuthenticationPrincipal User currentUser,
            @RequestBody SendMessageRequest request) {
        ChatMessage message = chatService.sendMessage(currentUser, request);
        return ResponseEntity.ok(ApiResponse.success(message, "Message sent successfully"));
    }

    @PutMapping("/{conversationId}/read")
    public ResponseEntity<ApiResponse<Void>> markAsRead(
            @AuthenticationPrincipal User currentUser,
            @PathVariable String conversationId) {
        chatService.markAsRead(currentUser, conversationId);
        return ResponseEntity.ok(ApiResponse.success(null, "Marked conversation as read"));
    }
}
