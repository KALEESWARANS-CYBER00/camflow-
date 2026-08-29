package com.camflow.auth.repository;

import com.camflow.auth.model.User;
import com.camflow.common.enums.UserRole;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    List<User> findByOrganizationId(String organizationId);
    long countByOrganizationId(String organizationId);
    List<User> findByOrganizationIdAndRole(String organizationId, UserRole role);
}
