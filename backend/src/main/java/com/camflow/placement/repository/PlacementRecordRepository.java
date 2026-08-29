package com.camflow.placement.repository;

import com.camflow.placement.model.PlacementRecord;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PlacementRecordRepository extends MongoRepository<PlacementRecord, String> {
    List<PlacementRecord> findByOrganizationId(String organizationId);
    List<PlacementRecord> findByStudentId(String studentId);
    List<PlacementRecord> findByOrganizationIdAndStudentId(String organizationId, String studentId);
    List<PlacementRecord> findByCompanyId(String companyId);
    List<PlacementRecord> findByJobId(String jobId);
    Optional<PlacementRecord> findByOrganizationIdAndStudentIdAndJobId(String organizationId, String studentId, String jobId);
    long countByOrganizationId(String organizationId);
}
