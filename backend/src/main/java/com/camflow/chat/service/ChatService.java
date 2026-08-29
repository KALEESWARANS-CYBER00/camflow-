package com.camflow.chat.service;

import com.camflow.chat.dto.SendMessageRequest;
import com.camflow.chat.model.ChatMessage;
import com.camflow.chat.model.Conversation;
import com.camflow.chat.repository.ChatMessageRepository;
import com.camflow.chat.repository.ConversationRepository;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final ConversationRepository conversationRepository;
    private final ChatMessageRepository chatMessageRepository;
    private final UserRepository userRepository;

    public List<Conversation> getTeamConversations(User currentUser) {
        if (currentUser.getRole() == UserRole.ORG_MANAGER) {
            return conversationRepository.findByOrganizationIdAndManagerUserIdAndConversationType(
                    currentUser.getOrganizationId(), currentUser.getId(), "TEAM");
        } else if (currentUser.getRole() == UserRole.ORG_MEMBER) {
            return conversationRepository.findByOrganizationIdAndMemberUserId(
                    currentUser.getOrganizationId(), currentUser.getId());
        }
        return List.of();
    }

    public List<Conversation> getRecruiterConversations(User currentUser) {
        if (currentUser.getRole() == UserRole.ORG_MANAGER) {
            return conversationRepository.findByOrganizationIdAndManagerUserIdAndConversationType(
                    currentUser.getOrganizationId(), currentUser.getId(), "RECRUITER");
        }
        return List.of();
    }

    @Transactional
    public Conversation getOrCreateTeamConversation(User currentUser, String memberUserId) {
        User otherParty = userRepository.findById(memberUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + memberUserId));

        if (!otherParty.getOrganizationId().equals(currentUser.getOrganizationId())) {
            throw new AccessDeniedException("Multi-tenant security violation: User is in another organization");
        }

        // Determine who is the manager and who is the member in this conversation
        String managerId;
        String memberId;
        String participantEmail; // the "other" person shown in conversation list

        if (currentUser.getRole() == UserRole.ORG_MANAGER) {
            managerId       = currentUser.getId();
            memberId        = memberUserId;
            participantEmail = otherParty.getEmail(); // member's email shown to manager
        } else {
            // ORG_MEMBER initiating — memberUserId param is the manager they want to chat with
            managerId        = memberUserId;
            memberId         = currentUser.getId();
            participantEmail = otherParty.getEmail(); // manager's email shown to member
        }

        Optional<Conversation> existing = conversationRepository.findByOrganizationIdAndManagerUserIdAndMemberUserId(
                currentUser.getOrganizationId(), managerId, memberId);

        if (existing.isPresent()) {
            return existing.get();
        }

        Conversation conv = Conversation.builder()
                .organizationId(currentUser.getOrganizationId())
                .conversationType("TEAM")
                .managerUserId(managerId)
                .memberUserId(memberId)
                .participantName(participantEmail)
                .participantEmail(participantEmail)
                .lastMessage("Conversation started")
                .lastMessageTime(LocalDateTime.now())
                .unreadCountManager(0)
                .unreadCountParticipant(0)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        return conversationRepository.save(conv);
    }


    @Transactional
    public ChatMessage sendMessage(User currentUser, SendMessageRequest request) {
        Conversation conversation = conversationRepository.findById(request.getConversationId())
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found"));

        // Security check: currentUser must be manager or participant in conversation
        if (!currentUser.getId().equals(conversation.getManagerUserId())
                && !currentUser.getId().equals(conversation.getMemberUserId())
                && !currentUser.getId().equals(conversation.getRecruiterUserId())) {
            throw new AccessDeniedException("Security error: Not authorized to post to this conversation");
        }

        String recipientId = currentUser.getId().equals(conversation.getManagerUserId())
                ? (conversation.getMemberUserId() != null ? conversation.getMemberUserId() : conversation.getRecruiterUserId())
                : conversation.getManagerUserId();

        ChatMessage message = ChatMessage.builder()
                .conversationId(conversation.getId())
                .organizationId(currentUser.getOrganizationId())
                .senderId(currentUser.getId())
                .senderEmail(currentUser.getEmail())
                .senderRole(currentUser.getRole().name())
                .recipientId(recipientId)
                .content(request.getContent())
                .entityType(request.getEntityType())
                .entityId(request.getEntityId())
                .entityTitle(request.getEntityTitle())
                .entitySubtext(request.getEntitySubtext())
                .attachments(request.getAttachments() != null ? request.getAttachments() : List.of())
                .read(false)
                .createdAt(LocalDateTime.now())
                .build();

        ChatMessage savedMessage = chatMessageRepository.save(message);

        // Update conversation state
        conversation.setLastMessage(request.getContent());
        conversation.setLastMessageTime(LocalDateTime.now());
        conversation.setUpdatedAt(LocalDateTime.now());

        if (currentUser.getId().equals(conversation.getManagerUserId())) {
            conversation.setUnreadCountParticipant(conversation.getUnreadCountParticipant() + 1);
        } else {
            conversation.setUnreadCountManager(conversation.getUnreadCountManager() + 1);
        }

        conversationRepository.save(conversation);
        return savedMessage;
    }

    public List<ChatMessage> getMessages(User currentUser, String conversationId) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found"));

        // Security check
        if (!currentUser.getId().equals(conversation.getManagerUserId())
                && !currentUser.getId().equals(conversation.getMemberUserId())
                && !currentUser.getId().equals(conversation.getRecruiterUserId())) {
            throw new AccessDeniedException("Security error: Not authorized to view conversation");
        }

        return chatMessageRepository.findByConversationIdOrderByCreatedAtAsc(conversationId);
    }

    @Transactional
    public void markAsRead(User currentUser, String conversationId) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found"));

        if (currentUser.getId().equals(conversation.getManagerUserId())) {
            conversation.setUnreadCountManager(0);
        } else {
            conversation.setUnreadCountParticipant(0);
        }
        conversationRepository.save(conversation);
    }
}
