package com.camflow.chat.repository;

import com.camflow.chat.model.Conversation;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConversationRepository extends MongoRepository<Conversation, String> {
    List<Conversation> findByOrganizationIdAndManagerUserIdAndConversationType(String organizationId, String managerUserId, String conversationType);
    List<Conversation> findByOrganizationIdAndMemberUserId(String organizationId, String memberUserId);
    Optional<Conversation> findByOrganizationIdAndManagerUserIdAndMemberUserId(String organizationId, String managerUserId, String memberUserId);
    Optional<Conversation> findByOrganizationIdAndManagerUserIdAndRecruiterUserId(String organizationId, String managerUserId, String recruiterUserId);
}
