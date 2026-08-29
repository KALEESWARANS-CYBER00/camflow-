package com.camflow.organization.repository;

import com.camflow.organization.model.Department;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DepartmentRepository extends MongoRepository<Department, String> {
    List<Department> findByOrganizationId(String organizationId);
    List<Department> findByOrganizationIdAndActiveTrue(String organizationId);
}
