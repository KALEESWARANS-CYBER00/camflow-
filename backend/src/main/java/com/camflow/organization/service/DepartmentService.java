package com.camflow.organization.service;

import com.camflow.organization.model.Department;
import com.camflow.organization.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DepartmentService {

    @Autowired
    private DepartmentRepository departmentRepository;

    public List<Department> getDepartmentsByOrg(String organizationId) {
        return departmentRepository.findByOrganizationId(organizationId);
    }

    public List<Department> getActiveDepartmentsByOrg(String organizationId) {
        return departmentRepository.findByOrganizationIdAndActiveTrue(organizationId);
    }

    public Department createDepartment(Department department) {
        return departmentRepository.save(department);
    }

    public Optional<Department> updateDepartment(String id, Department updated) {
        return departmentRepository.findById(id).map(existing -> {
            if (updated.getFacultyName() != null) existing.setFacultyName(updated.getFacultyName());
            if (updated.getDepartmentName() != null) existing.setDepartmentName(updated.getDepartmentName());
            if (updated.getCode() != null) existing.setCode(updated.getCode());
            existing.setActive(updated.isActive());
            return departmentRepository.save(existing);
        });
    }

    public boolean toggleDepartmentStatus(String id) {
        Optional<Department> dept = departmentRepository.findById(id);
        if (dept.isPresent()) {
            Department d = dept.get();
            d.setActive(!d.isActive());
            departmentRepository.save(d);
            return true;
        }
        return false;
    }
}
