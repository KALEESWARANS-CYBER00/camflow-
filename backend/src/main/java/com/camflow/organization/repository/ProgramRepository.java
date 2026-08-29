package com.camflow.organization.repository;

import com.camflow.organization.model.Program;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProgramRepository extends MongoRepository<Program, String> {
    List<Program> findByOrganizationId(String organizationId);
    List<Program> findByOrganizationIdAndDepartmentId(String organizationId, String departmentId);
    List<Program> findByOrganizationIdAndActiveTrue(String organizationId);
}
