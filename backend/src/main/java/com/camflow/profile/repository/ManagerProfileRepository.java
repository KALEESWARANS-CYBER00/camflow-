package com.camflow.profile.repository;

import com.camflow.profile.model.ManagerProfile;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ManagerProfileRepository extends MongoRepository<ManagerProfile, String> {
    Optional<ManagerProfile> findByUserId(String userId);
    List<ManagerProfile> findByOrganizationId(String organizationId);
}
