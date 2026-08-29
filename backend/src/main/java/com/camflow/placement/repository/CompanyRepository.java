package com.camflow.placement.repository;

import com.camflow.placement.model.Company;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompanyRepository extends MongoRepository<Company, String> {
    List<Company> findByOrganizationId(String organizationId);
    List<Company> findByOrganizationIdAndStatus(String organizationId, String status);
    long countByOrganizationId(String organizationId);
}
