package com.camflow.placement.repository;

import com.camflow.placement.model.JobApplication;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobApplicationRepository extends MongoRepository<JobApplication, String> {
    List<JobApplication> findByOrganizationId(String organizationId);
    List<JobApplication> findByJobId(String jobId);
    List<JobApplication> findByStudentId(String studentId);
    List<JobApplication> findByOrganizationIdAndStage(String organizationId, String stage);
    long countByOrganizationId(String organizationId);
    boolean existsByJobIdAndStudentId(String jobId, String studentId);
}
