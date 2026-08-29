package com.camflow.placement.repository;

import com.camflow.placement.model.Job;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends MongoRepository<Job, String> {
    List<Job> findByOrganizationId(String organizationId);
    List<Job> findByOrganizationIdAndStatus(String organizationId, String status);
    long countByOrganizationId(String organizationId);
}
