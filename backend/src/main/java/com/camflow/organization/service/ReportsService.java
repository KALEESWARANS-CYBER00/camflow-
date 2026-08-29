package com.camflow.organization.service;

import com.camflow.auth.model.User;
import com.camflow.organization.model.Department;
import com.camflow.organization.repository.DepartmentRepository;
import com.camflow.placement.model.Company;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.PlacementDrive;
import com.camflow.placement.repository.CompanyRepository;
import com.camflow.placement.repository.JobRepository;
import com.camflow.placement.repository.PlacementDriveRepository;
import com.camflow.profile.model.StudentProfile;
import com.camflow.profile.repository.StudentProfileRepository;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class ReportsService {

    private final StudentProfileRepository studentProfileRepository;
    private final DepartmentRepository departmentRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final PlacementDriveRepository driveRepository;

    @Data
    @Builder
    public static class DepartmentReportRow {
        private String departmentName;
        private long totalStudents;
        private long eligibleStudents;
        private long applicationsCount;
        private long selectedCount;
        private long placedStudents;
        private long yetToBePlacedStudents;
        private double placementPercentage;
    }

    @Data
    @Builder
    public static class CompanyReportRow {
        private String companyName;
        private long jobsCount;
        private long drivesCount;
        private long applicationsCount;
        private long shortlistedCount;
        private long selectedCount;
        private long placedCount;
        private double highestCtc;
    }

    @Data
    @Builder
    public static class DriveReportRow {
        private int sno;
        private String rollNumber;
        private String studentName;
        private String department;
        private String companyName;
        private Double ctc;
        private String driveDate;
    }

    @Data
    @Builder
    public static class UnplacedStudentRow {
        private String rollNumber;
        private String studentName;
        private String department;
        private Integer graduationYear;
        private Double ugCgpa;
        private String email;
    }

    private final com.camflow.placement.repository.JobApplicationRepository jobApplicationRepository;
    private final com.camflow.placement.repository.PlacementRecordRepository placementRecordRepository;

    public List<DepartmentReportRow> getDepartmentReport(User user) {
        String orgId = user.getOrganizationId();
        List<Department> depts = departmentRepository.findByOrganizationIdAndActiveTrue(orgId);
        List<StudentProfile> allStudents = studentProfileRepository.findByOrganizationId(orgId);
        List<PlacementDrive> drives = driveRepository.findByOrganizationIdAndStatus(orgId, "DRIVE_COMPLETED");
        List<com.camflow.placement.model.JobApplication> allApps = jobApplicationRepository.findByOrganizationId(orgId);
        List<com.camflow.placement.model.PlacementRecord> allPlacements = placementRecordRepository.findByOrganizationId(orgId);

        Set<String> placedStudentIds = new HashSet<>();
        for (PlacementDrive d : drives) {
            if (d.getPlacedStudentIds() != null) placedStudentIds.addAll(d.getPlacedStudentIds());
        }
        for (com.camflow.placement.model.PlacementRecord pr : allPlacements) {
            if (pr.getStudentId() != null) placedStudentIds.add(pr.getStudentId());
        }

        List<DepartmentReportRow> report = new ArrayList<>();
        for (Department dept : depts) {
            List<StudentProfile> deptStudents = allStudents.stream()
                    .filter(s -> dept.getDepartmentName().equalsIgnoreCase(s.getDepartment()))
                    .toList();

            long total = deptStudents.size();
            long placed = deptStudents.stream().filter(s -> 
                placedStudentIds.contains(s.getId()) || 
                placedStudentIds.contains(s.getUserId()) || 
                "PLACED".equalsIgnoreCase(s.getPlacementStatus())
            ).count();
            long unplaced = Math.max(0, total - placed);
            long appCount = allApps.stream()
                    .filter(a -> dept.getDepartmentName().equalsIgnoreCase(a.getDepartment()))
                    .count();
            double pct = total > 0 ? (placed * 100.0 / total) : 0.0;

            report.add(DepartmentReportRow.builder()
                    .departmentName(dept.getDepartmentName())
                    .totalStudents(total)
                    .eligibleStudents(total)
                    .applicationsCount(appCount)
                    .selectedCount(placed)
                    .placedStudents(placed)
                    .yetToBePlacedStudents(unplaced)
                    .placementPercentage(Math.round(pct * 10.0) / 10.0)
                    .build());
        }
        return report;
    }

    public List<CompanyReportRow> getCompanyReport(User user) {
        String orgId = user.getOrganizationId();
        List<Company> companies = companyRepository.findByOrganizationId(orgId);
        List<Job> jobs = jobRepository.findByOrganizationId(orgId);
        List<PlacementDrive> drives = driveRepository.findByOrganizationId(orgId);

        List<CompanyReportRow> list = new ArrayList<>();
        for (Company c : companies) {
            long jobCnt = jobs.stream().filter(j -> c.getId().equals(j.getCompanyId()) || c.getCompanyName().equalsIgnoreCase(j.getCompanyName())).count();
            List<PlacementDrive> compDrives = drives.stream().filter(d -> c.getId().equals(d.getCompanyId()) || c.getCompanyName().equalsIgnoreCase(d.getCompanyName())).toList();

            long driveCnt = compDrives.size();
            long apps = compDrives.stream().mapToLong(d -> d.getTotalApplicants() != null ? d.getTotalApplicants() : 0).sum();
            long shortlisted = compDrives.stream().mapToLong(d -> d.getShortlistedCount() != null ? d.getShortlistedCount() : 0).sum();
            long selected = compDrives.stream().mapToLong(d -> d.getSelectedCount() != null ? d.getSelectedCount() : 0).sum();
            long placed = compDrives.stream().mapToLong(d -> d.getPlacedCount() != null ? d.getPlacedCount() : 0).sum();
            double maxCtc = compDrives.stream().mapToDouble(d -> d.getHighestCtc() != null ? d.getHighestCtc() : 0.0).max().orElse(0.0);

            list.add(CompanyReportRow.builder()
                    .companyName(c.getCompanyName())
                    .jobsCount(jobCnt)
                    .drivesCount(driveCnt)
                    .applicationsCount(apps)
                    .shortlistedCount(shortlisted)
                    .selectedCount(selected)
                    .placedCount(placed)
                    .highestCtc(maxCtc)
                    .build());
        }
        return list;
    }

    public String exportCsv(User user, String reportType) {
        StringBuilder csv = new StringBuilder();
        if ("department".equalsIgnoreCase(reportType)) {
            csv.append("Department,Total Students,Placed Students,Yet to be Placed,Placement %\n");
            for (DepartmentReportRow r : getDepartmentReport(user)) {
                csv.append(String.format("\"%s\",%d,%d,%d,%.1f%%\n",
                        r.getDepartmentName(), r.getTotalStudents(), r.getPlacedStudents(), r.getYetToBePlacedStudents(), r.getPlacementPercentage()));
            }
        } else if ("company".equalsIgnoreCase(reportType)) {
            csv.append("Company Name,Jobs,Drives,Placed Students,Highest CTC (LPA)\n");
            for (CompanyReportRow r : getCompanyReport(user)) {
                csv.append(String.format("\"%s\",%d,%d,%d,%.2f\n",
                        r.getCompanyName(), r.getJobsCount(), r.getDrivesCount(), r.getPlacedCount(), r.getHighestCtc()));
            }
        }
        return csv.toString();
    }
}
