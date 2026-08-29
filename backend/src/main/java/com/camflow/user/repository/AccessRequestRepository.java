package com.camflow.user.repository;

import com.camflow.user.model.AccessRequest;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AccessRequestRepository extends MongoRepository<AccessRequest, String> {
    List<AccessRequest> findByOrganizationId(String organizationId);
    List<AccessRequest> findByOrganizationIdAndStatus(String organizationId, String status);
    long countByOrganizationIdAndStatus(String organizationId, String status);
}
