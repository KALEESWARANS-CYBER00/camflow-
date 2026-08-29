package com.camflow.dashboard.dto;

import com.camflow.audit.model.AuditLog;
import java.util.List;

public class DashboardSummaryDto {

    private String organizationId;
    private String collegeName;
    private long totalStudents;
    private long activeUsers;
    private long totalDepartments;
    private long totalCompanies;
    private long totalJobs;
    private long totalDrives;
    private long totalApplications;
    private long placedStudents;
    private long unplacedStudents;
    private List<AuditLog> recentActivity;

    public DashboardSummaryDto() {}

    public String getOrganizationId() {
        return organizationId;
    }

    public void setOrganizationId(String organizationId) {
        this.organizationId = organizationId;
    }

    public String getCollegeName() {
        return collegeName;
    }

    public void setCollegeName(String collegeName) {
        this.collegeName = collegeName;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getActiveUsers() {
        return activeUsers;
    }

    public void setActiveUsers(long activeUsers) {
        this.activeUsers = activeUsers;
    }

    public long getTotalDepartments() {
        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {
        this.totalDepartments = totalDepartments;
    }

    public long getTotalCompanies() {
        return totalCompanies;
    }

    public void setTotalCompanies(long totalCompanies) {
        this.totalCompanies = totalCompanies;
    }

    public long getTotalJobs() {
        return totalJobs;
    }

    public void setTotalJobs(long totalJobs) {
        this.totalJobs = totalJobs;
    }

    public long getTotalDrives() {
        return totalDrives;
    }

    public void setTotalDrives(long totalDrives) {
        this.totalDrives = totalDrives;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public void setTotalApplications(long totalApplications) {
        this.totalApplications = totalApplications;
    }

    public long getPlacedStudents() {
        return placedStudents;
    }

    public void setPlacedStudents(long placedStudents) {
        this.placedStudents = placedStudents;
    }

    public long getUnplacedStudents() {
        return unplacedStudents;
    }

    public void setUnplacedStudents(long unplacedStudents) {
        this.unplacedStudents = unplacedStudents;
    }

    public List<AuditLog> getRecentActivity() {
        return recentActivity;
    }

    public void setRecentActivity(List<AuditLog> recentActivity) {
        this.recentActivity = recentActivity;
    }
}
