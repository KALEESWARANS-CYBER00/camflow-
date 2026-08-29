package com.camflow.placement.service;

import com.camflow.auth.model.User;
import com.camflow.placement.model.Job;
import com.camflow.profile.model.StudentProfile;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class JobEligibilityService {

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class EligibilityResult {
        private boolean eligible;
        private List<String> reasons;
    }

    public EligibilityResult checkEligibility(StudentProfile profile, User user, Job job) {
        List<String> reasons = new ArrayList<>();

        // 1. Organization Check
        if (job.getOrganizationId() != null && user.getOrganizationId() != null
                && !job.getOrganizationId().equalsIgnoreCase(user.getOrganizationId())) {
            reasons.add("Job belongs to a different organization.");
        }

        // 2. Department Check
        List<String> depts = job.getEligibleDepartments();
        if (depts != null && !depts.isEmpty()) {
            boolean allowsAll = depts.stream().anyMatch(d -> "ALL".equalsIgnoreCase(d.trim()));
            if (!allowsAll) {
                String studentDept = profile.getDepartment();
                if (studentDept == null || studentDept.isBlank()) {
                    reasons.add("Student department profile is incomplete.");
                } else {
                    boolean deptMatch = depts.stream().anyMatch(d -> 
                        d.equalsIgnoreCase(studentDept.trim()) || 
                        d.equalsIgnoreCase(getDeptCode(studentDept)) ||
                        studentDept.toLowerCase().contains(d.toLowerCase())
                    );
                    if (!deptMatch) {
                        reasons.add("Job is targeted to: " + String.join(", ", depts) + ". Your department is: " + studentDept);
                    }
                }
            }
        }

        // 3. Minimum CGPA & Academic Standard Checks
        Double reqUg = job.getMinimumUgCgpa() != null ? job.getMinimumUgCgpa() : job.getMinCgpa();
        if (reqUg != null && reqUg > 0) {
            Double cgpa = profile.getUgCgpa();
            if (cgpa == null || cgpa < reqUg) {
                reasons.add("Requires minimum UG CGPA of " + reqUg + " (Your CGPA: " + (cgpa != null ? cgpa : "N/A") + ")");
            }
        }

        if (job.getMinimumSslc() != null && job.getMinimumSslc() > 0) {
            Double sslc = profile.getSslcPercentage();
            if (sslc == null || sslc < job.getMinimumSslc()) {
                reasons.add("Requires minimum SSLC of " + job.getMinimumSslc() + "% (Your SSLC: " + (sslc != null ? sslc : "N/A") + "%)");
            }
        }

        if (job.getMinimumHslc() != null && job.getMinimumHslc() > 0) {
            Double hslc = profile.getHscPercentage();
            if (hslc == null || hslc < job.getMinimumHslc()) {
                reasons.add("Requires minimum HSC/HSLC of " + job.getMinimumHslc() + "% (Your HSLC: " + (hslc != null ? hslc : "N/A") + "%)");
            }
        }

        if (job.getMinimumPgCgpa() != null && job.getMinimumPgCgpa() > 0) {
            Double pgCgpa = profile.getPgCgpa();
            if (pgCgpa == null || pgCgpa < job.getMinimumPgCgpa()) {
                reasons.add("Requires minimum PG CGPA of " + job.getMinimumPgCgpa() + " (Your PG CGPA: " + (pgCgpa != null ? pgCgpa : "N/A") + ")");
            }
        }

        // 4. Graduation Year Check
        if (job.getEligibleGraduationYears() != null && !job.getEligibleGraduationYears().isEmpty()) {
            Integer gradYear = profile.getGraduationYear();
            if (gradYear == null || !job.getEligibleGraduationYears().contains(gradYear)) {
                reasons.add("Eligible graduation years: " + job.getEligibleGraduationYears() + " (Your year: " + (gradYear != null ? gradYear : "N/A") + ")");
            }
        }

        // 5. Job Deadline & Status Check
        if (job.getApplicationDeadline() != null && java.time.Instant.now().isAfter(job.getApplicationDeadline())) {
            reasons.add("Application deadline has passed (" + job.getApplicationDeadline() + ").");
        }

        if (job.getStatus() != null && ("CLOSED".equalsIgnoreCase(job.getStatus()) || "DRAFT".equalsIgnoreCase(job.getStatus()) || "CANCELLED".equalsIgnoreCase(job.getStatus()))) {
            reasons.add("Job status is " + job.getStatus());
        }

        boolean isEligible = reasons.isEmpty();
        return EligibilityResult.builder()
                .eligible(isEligible)
                .reasons(reasons)
                .build();
    }

    private String getDeptCode(String deptName) {
        if (deptName == null) return "";
        String upper = deptName.toUpperCase();
        if (upper.contains("COMPUTER") || upper.contains("CSE")) return "CSE";
        if (upper.contains("ELECTRONICS") || upper.contains("ECE")) return "ECE";
        if (upper.contains("ELECTRICAL") || upper.contains("EEE")) return "EEE";
        if (upper.contains("MECHANICAL") || upper.contains("MECH")) return "MECH";
        if (upper.contains("CIVIL")) return "CIVIL";
        if (upper.contains("INFORMATION") || upper.contains("IT")) return "IT";
        return deptName;
    }
}
