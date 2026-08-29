package com.camflow.chat.controller;

import com.camflow.chat.dto.SendMessageRequest;
import com.camflow.chat.model.ChatMessage;
import com.camflow.chat.model.Conversation;
import com.camflow.chat.service.ChatService;
import com.camflow.common.dto.ApiResponse;
import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.config.UserPrincipal;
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
    private final UserRepository userRepository;

    @GetMapping("/team")
    public ResponseEntity<ApiResponse<List<Conversation>>> getTeamConversations(@AuthenticationPrincipal UserPrincipal principal) {
        User currentUser = getUserFromPrincipal(principal);
        List<Conversation> conversations = chatService.getTeamConversations(currentUser);
        return ResponseEntity.ok(ApiResponse.success(conversations));
    }

    @GetMapping("/recruiter")
    public ResponseEntity<ApiResponse<List<Conversation>>> getRecruiterConversations(@AuthenticationPrincipal UserPrincipal principal) {
        User currentUser = getUserFromPrincipal(principal);
        List<Conversation> conversations = chatService.getRecruiterConversations(currentUser);
        return ResponseEntity.ok(ApiResponse.success(conversations));
    }

    @PostMapping("/team/start/{memberUserId}")
    public ResponseEntity<ApiResponse<Conversation>> startTeamConversation(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String memberUserId) {
        User currentUser = getUserFromPrincipal(principal);
        Conversation conversation = chatService.getOrCreateTeamConversation(currentUser, memberUserId);
        return ResponseEntity.ok(ApiResponse.success(conversation));
    }

    @GetMapping("/{conversationId}/messages")
    public ResponseEntity<ApiResponse<List<ChatMessage>>> getMessages(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String conversationId) {
        User currentUser = getUserFromPrincipal(principal);
        List<ChatMessage> messages = chatService.getMessages(currentUser, conversationId);
        return ResponseEntity.ok(ApiResponse.success(messages));
    }

    @PostMapping("/message")
    public ResponseEntity<ApiResponse<ChatMessage>> sendMessage(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody SendMessageRequest request) {
        User currentUser = getUserFromPrincipal(principal);
        ChatMessage message = chatService.sendMessage(currentUser, request);
        return ResponseEntity.ok(ApiResponse.success("Message sent successfully", message));
    }

    @PutMapping("/{conversationId}/read")
    public ResponseEntity<ApiResponse<Void>> markAsRead(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String conversationId) {
        User currentUser = getUserFromPrincipal(principal);
        chatService.markAsRead(currentUser, conversationId);
        return ResponseEntity.ok(ApiResponse.success("Marked conversation as read", null));
    }

    private User getUserFromPrincipal(UserPrincipal principal) {
        if (principal == null || principal.getUserId() == null) return null;
        return userRepository.findById(principal.getUserId()).orElse(null);
    }
}
