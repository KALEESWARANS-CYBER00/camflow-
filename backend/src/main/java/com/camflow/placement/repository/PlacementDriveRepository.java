package com.camflow.placement.repository;

import com.camflow.placement.model.PlacementDrive;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlacementDriveRepository extends MongoRepository<PlacementDrive, String> {
    List<PlacementDrive> findByOrganizationId(String organizationId);
    List<PlacementDrive> findByOrganizationIdAndStatus(String organizationId, String status);
    long countByOrganizationId(String organizationId);
}
