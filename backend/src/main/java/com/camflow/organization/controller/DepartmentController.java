package com.camflow.organization.controller;

import com.camflow.common.dto.ApiResponse;
import com.camflow.organization.model.Department;
import com.camflow.organization.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/organizations/{orgId}/departments")
public class DepartmentController {

    @Autowired
    private DepartmentService departmentService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Department>>> getActiveDepartments(@PathVariable String orgId) {
        List<Department> departments = departmentService.getActiveDepartmentsByOrg(orgId);
        return ResponseEntity.ok(ApiResponse.success("Departments retrieved successfully", departments));
    }

    @GetMapping("/all")
    @PreAuthorize("hasAuthority('ORG_ADMIN')")
    public ResponseEntity<ApiResponse<List<Department>>> getAllDepartments(@PathVariable String orgId) {
        List<Department> departments = departmentService.getDepartmentsByOrg(orgId);
        return ResponseEntity.ok(ApiResponse.success("All departments retrieved successfully", departments));
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ORG_ADMIN')")
    public ResponseEntity<ApiResponse<Department>> createDepartment(
            @PathVariable String orgId,
            @RequestBody Department department) {
        department.setOrganizationId(orgId);
        Department saved = departmentService.createDepartment(department);
        return ResponseEntity.ok(ApiResponse.success("Department created successfully", saved));
    }

    @PutMapping("/{deptId}")
    @PreAuthorize("hasAuthority('ORG_ADMIN')")
    public ResponseEntity<ApiResponse<Department>> updateDepartment(
            @PathVariable String orgId,
            @PathVariable String deptId,
            @RequestBody Department department) {
        return departmentService.updateDepartment(deptId, department)
                .map(updated -> ResponseEntity.ok(ApiResponse.success("Department updated", updated)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{deptId}/toggle-active")
    @PreAuthorize("hasAuthority('ORG_ADMIN')")
    public ResponseEntity<ApiResponse<String>> toggleDepartmentStatus(
            @PathVariable String orgId,
            @PathVariable String deptId) {
        boolean toggled = departmentService.toggleDepartmentStatus(deptId);
        if (toggled) {
            return ResponseEntity.ok(ApiResponse.success("Department status toggled successfully", "Updated"));
        }
        return ResponseEntity.notFound().build();
    }
}
