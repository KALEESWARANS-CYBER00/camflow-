package com.camflow.profile.repository;

import com.camflow.profile.model.StudentProfile;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentProfileRepository extends MongoRepository<StudentProfile, String> {
    Optional<StudentProfile> findByUserId(String userId);
    Optional<StudentProfile> findByOrganizationIdAndRollNumber(String organizationId, String rollNumber);
    List<StudentProfile> findByOrganizationId(String organizationId);
    long countByOrganizationId(String organizationId);
    boolean existsByOrganizationIdAndRollNumber(String organizationId, String rollNumber);
}
