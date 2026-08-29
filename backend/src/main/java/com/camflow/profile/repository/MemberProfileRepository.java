package com.camflow.profile.repository;

import com.camflow.profile.model.MemberProfile;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MemberProfileRepository extends MongoRepository<MemberProfile, String> {
    Optional<MemberProfile> findByUserId(String userId);
    List<MemberProfile> findByOrganizationId(String organizationId);
    List<MemberProfile> findByAssignedManagerId(String assignedManagerId);
}
