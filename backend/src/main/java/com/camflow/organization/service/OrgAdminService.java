package com.camflow.organization.service;

import com.camflow.audit.model.AuditLog;
import com.camflow.audit.repository.AuditLogRepository;
import com.camflow.audit.service.AuditLogService;
import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.enums.AccountStatus;
import com.camflow.common.enums.UserRole;
import com.camflow.common.exception.CustomExceptions.ResourceNotFoundException;
import com.camflow.common.exception.CustomExceptions.AccessDeniedException;
import com.camflow.notification.model.Notification;
import com.camflow.notification.repository.NotificationRepository;
import com.camflow.organization.model.Department;
import com.camflow.organization.model.Program;
import com.camflow.organization.repository.DepartmentRepository;
import com.camflow.organization.repository.ProgramRepository;
import com.camflow.placement.model.Company;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.PlacementDrive;
import com.camflow.placement.repository.CompanyRepository;
import com.camflow.placement.repository.JobRepository;
import com.camflow.placement.repository.PlacementDriveRepository;
import com.camflow.profile.model.StudentProfile;
import com.camflow.profile.repository.StudentProfileRepository;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import com.camflow.user.model.AccessRequest;
import com.camflow.user.repository.AccessRequestRepository;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;

@Service
@RequiredArgsConstructor
public class OrgAdminService {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final DepartmentRepository departmentRepository;
    private final ProgramRepository programRepository;
    private final AccessRequestRepository accessRequestRepository;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final PlacementDriveRepository driveRepository;
    private final NotificationRepository notificationRepository;
    private final AuditLogRepository auditLogRepository;
    private final AuditLogService auditLogService;
    private final PasswordEncoder passwordEncoder;

    @Data
    @Builder
    public static class AdminDashboardDto {
        private String organizationId;
        private long totalStudents;
        private long totalManagers;
        private long totalMembers;
        private long totalDepartments;
        private long totalPrograms;
        private long totalCompanies;
        private long totalJobs;
        private long totalDrives;
        private long pendingAccessRequests;
        private long placedStudents;
        private long yetToBePlacedStudents;
        private List<AuditLog> recentActivity;
    }

    public AdminDashboardDto getDashboard(User adminUser) {
        verifyAdmin(adminUser);
        String orgId = adminUser.getOrganizationId();

        long students = studentProfileRepository.countByOrganizationId(orgId);
        long managers = userRepository.findByOrganizationId(orgId).stream()
                .filter(u -> u.getRole() == UserRole.ORG_MANAGER).count();
        long members = userRepository.findByOrganizationId(orgId).stream()
                .filter(u -> u.getRole() == UserRole.ORG_MEMBER).count();
        long depts = departmentRepository.findByOrganizationIdAndActiveTrue(orgId).size();
        long progs = programRepository.findByOrganizationIdAndActiveTrue(orgId).size();
        long comps = companyRepository.countByOrganizationId(orgId);
        long jobs = jobRepository.countByOrganizationId(orgId);
        long drives = driveRepository.countByOrganizationId(orgId);
        long requests = accessRequestRepository.countByOrganizationIdAndStatus(orgId, "PENDING");

        List<PlacementDrive> completedDrives = driveRepository.findByOrganizationIdAndStatus(orgId, "DRIVE_COMPLETED");
        Set<String> placedStudentIds = new HashSet<>();
        for (PlacementDrive d : completedDrives) {
            if (d.getPlacedStudentIds() != null) {
                placedStudentIds.addAll(d.getPlacedStudentIds());
            }
        }
        long placedCount = placedStudentIds.size();
        long unplacedCount = Math.max(0, students - placedCount);

        List<AuditLog> activity = auditLogRepository.findTop10ByOrganizationIdOrderByTimestampDesc(orgId);

        return AdminDashboardDto.builder()
                .organizationId(orgId)
                .totalStudents(students)
                .totalManagers(managers)
                .totalMembers(members)
                .totalDepartments(depts)
                .totalPrograms(progs)
                .totalCompanies(comps)
                .totalJobs(jobs)
                .totalDrives(drives)
                .pendingAccessRequests(requests)
                .placedStudents(placedCount)
                .yetToBePlacedStudents(unplacedCount)
                .recentActivity(activity)
                .build();
    }

    // Programs
    public List<Program> getPrograms(User adminUser) {
        verifyAdmin(adminUser);
        return programRepository.findByOrganizationId(adminUser.getOrganizationId());
    }

    public Program createProgram(Program program, User adminUser) {
        verifyAdmin(adminUser);
        program.setOrganizationId(adminUser.getOrganizationId());
        Program saved = programRepository.save(program);
        auditLogService.logEvent(adminUser.getId(), adminUser.getEmail(), adminUser.getOrganizationId(),
                "PROGRAM_CREATED", "PROGRAM", saved.getId(), "Created program: " + saved.getProgramName());
        return saved;
    }

    // Access Requests
    public List<AccessRequest> getAccessRequests(User adminUser) {
        verifyAdmin(adminUser);
        return accessRequestRepository.findByOrganizationId(adminUser.getOrganizationId());
    }

    @Transactional
    public AccessRequest approveAccessRequest(String requestId, User adminUser) {
        verifyAdmin(adminUser);
        AccessRequest req = accessRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Access request not found"));

        if (!req.getOrganizationId().equals(adminUser.getOrganizationId())) {
            throw new AccessDeniedException("Access request does not belong to your organization");
        }

        req.setStatus("APPROVED");
        req.setReviewedAt(Instant.now());
        req.setReviewedBy(adminUser.getEmail());
        accessRequestRepository.save(req);

        // Check if user already exists
        Optional<User> existingUserOpt = userRepository.findByEmail(req.getEmail());
        if (existingUserOpt.isPresent()) {
            User existingUser = existingUserOpt.get();
            existingUser.setAccountStatus(AccountStatus.ACTIVE);
            userRepository.save(existingUser);
        } else {
            User newUser = User.builder()
                    .email(req.getEmail())
                    .passwordHash(passwordEncoder.encode("Password123!"))
                    .role(UserRole.STUDENT)
                    .organizationId(adminUser.getOrganizationId())
                    .campusId(req.getCampusId() != null ? req.getCampusId() : "Rathinam Tech Zone Campus")
                    .accountStatus(AccountStatus.ACTIVE)
                    .emailVerified(true)
                    .build();
            User savedUser = userRepository.save(newUser);

            StudentProfile profile = StudentProfile.builder()
                    .userId(savedUser.getId())
                    .organizationId(adminUser.getOrganizationId())
                    .name(req.getStudentName())
                    .email(req.getEmail())
                    .rollNumber(req.getRollNumber())
                    .department(req.getDepartment())
                    .build();
            StudentProfile savedProfile = studentProfileRepository.save(profile);

            savedUser.setProfileId(savedProfile.getId());
            userRepository.save(savedUser);
        }


        auditLogService.logEvent(adminUser.getId(), adminUser.getEmail(), adminUser.getOrganizationId(),
                "STUDENT_ACCESS_APPROVED", "STUDENT", req.getEmail(), "Approved student access request: " + req.getRollNumber());

        return req;
    }

    @Transactional
    public AccessRequest rejectAccessRequest(String requestId, User adminUser) {
        verifyAdmin(adminUser);
        AccessRequest req = accessRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Access request not found"));

        req.setStatus("REJECTED");
        req.setReviewedAt(Instant.now());
        req.setReviewedBy(adminUser.getEmail());
        accessRequestRepository.save(req);

        auditLogService.logEvent(adminUser.getId(), adminUser.getEmail(), adminUser.getOrganizationId(),
                "STUDENT_ACCESS_REJECTED", "STUDENT", req.getEmail(), "Rejected student access request: " + req.getRollNumber());

        return req;
    }

    // Student Import Validation & Execution
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StudentImportRow {
        private String name;
        private String email;
        private String rollNumber;
        private String department;
        private Integer graduationYear;
        private String mobileNumber;
        private Double sslcPercentage;
        private Double hscPercentage;
        private Double ugCgpa;
        private Double pgCgpa;
        private String gender;
        private String hostelOrDayScholar;
        private String github;
        private String linkedin;
        private String portfolio;
        private String resumeLink;
        private String selfIntroLink;
        private String photoLink;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class StudentImportPreview {
        private int totalRows;
        private int validRows;
        private int duplicateRows;
        private int invalidRows;
        private List<String> errors;
        private List<StudentImportRow> validStudents;

        public int getCreated() { return validRows; }
        public int getUpdated() { return duplicateRows; }
        public int getDuplicates() { return duplicateRows; }
        public int getFailed() { return invalidRows; }
    }

    public StudentImportPreview previewImport(List<StudentImportRow> rows, User adminUser) {
        verifyAdmin(adminUser);
        String orgId = adminUser.getOrganizationId();

        int valid = 0;
        int dup = 0;
        int invalid = 0;
        List<String> errors = new ArrayList<>();
        List<StudentImportRow> validList = new ArrayList<>();

        if (rows == null) return StudentImportPreview.builder().build();

        for (int i = 0; i < rows.size(); i++) {
            StudentImportRow r = rows.get(i);
            int rowNum = i + 1;

            if (r.getRollNumber() == null || r.getRollNumber().isBlank() ||
                r.getEmail() == null || r.getEmail().isBlank()) {
                invalid++;
                errors.add("Row " + rowNum + ": Roll Number and Email are required.");
                continue;
            }

            String normalizedEmail = r.getEmail().trim().toLowerCase();
            r.setEmail(normalizedEmail);

            if (userRepository.existsByEmail(normalizedEmail)) {
                dup++;
                errors.add("Row " + rowNum + ": Email " + normalizedEmail + " already exists (will be updated idempotently).");
            } else {
                valid++;
            }
            validList.add(r);
        }

        return StudentImportPreview.builder()
                .totalRows(rows.size())
                .validRows(valid)
                .duplicateRows(dup)
                .invalidRows(invalid)
                .errors(errors)
                .validStudents(validList)
                .build();
    }

    @Transactional
    public int commitImport(List<StudentImportRow> rows, User adminUser) {
        verifyAdmin(adminUser);
        StudentImportPreview preview = previewImport(rows, adminUser);

        int count = 0;
        for (StudentImportRow r : preview.getValidStudents()) {
            String email = r.getEmail().trim().toLowerCase();
            Optional<User> existingUserOpt = userRepository.findByEmail(email);

            User user;
            if (existingUserOpt.isPresent()) {
                user = existingUserOpt.get();
            } else {
                User newUser = User.builder()
                        .email(email)
                        .passwordHash(passwordEncoder.encode("TempPassword123!"))
                        .role(UserRole.STUDENT)
                        .organizationId(adminUser.getOrganizationId())
                        .campusId("Rathinam Tech Zone Campus")
                        .accountStatus(AccountStatus.ACTIVE)
                        .emailVerified(true)
                        .build();
                user = userRepository.save(newUser);
            }

            // Normalize Student Type
            String studentType = "DAY_SCHOLAR";
            if (r.getHostelOrDayScholar() != null) {
                String val = r.getHostelOrDayScholar().trim().toUpperCase();
                if (val.contains("HOSTEL")) studentType = "HOSTELLER";
            }

            Optional<StudentProfile> profileOpt = studentProfileRepository.findByUserId(user.getId())
                    .or(() -> studentProfileRepository.findByOrganizationIdAndRollNumber(adminUser.getOrganizationId(), r.getRollNumber()));

            StudentProfile profile;
            if (profileOpt.isPresent()) {
                profile = profileOpt.get();
            } else {
                profile = StudentProfile.builder()
                        .userId(user.getId())
                        .organizationId(adminUser.getOrganizationId())
                        .build();
            }

            profile.setName(r.getName() != null && !r.getName().isBlank() ? r.getName() : "Student Candidate");
            profile.setEmail(email);
            profile.setRollNumber(r.getRollNumber());
            profile.setDepartment(r.getDepartment() != null ? r.getDepartment() : "Computer Science & Engineering");
            profile.setGraduationYear(r.getGraduationYear() != null ? r.getGraduationYear() : 2026);
            if (r.getMobileNumber() != null) profile.setMobileNumber(r.getMobileNumber());
            if (r.getSslcPercentage() != null) profile.setSslcPercentage(r.getSslcPercentage());
            if (r.getHscPercentage() != null) profile.setHscPercentage(r.getHscPercentage());
            if (r.getUgCgpa() != null) profile.setUgCgpa(r.getUgCgpa());
            if (r.getPgCgpa() != null) profile.setPgCgpa(r.getPgCgpa());
            if (r.getGender() != null) profile.setGender(r.getGender());
            profile.setHostelOrDayScholar(studentType);
            if (r.getGithub() != null) profile.setGithub(r.getGithub());
            if (r.getLinkedin() != null) profile.setLinkedin(r.getLinkedin());
            if (r.getPortfolio() != null) profile.setPortfolio(r.getPortfolio());
            if (r.getResumeLink() != null) profile.setResumeLink(r.getResumeLink());
            if (r.getSelfIntroLink() != null) profile.setSelfIntroLink(r.getSelfIntroLink());
            if (r.getPhotoLink() != null) profile.setPhotoLink(r.getPhotoLink());

            StudentProfile savedProfile = studentProfileRepository.save(profile);

            user.setProfileId(savedProfile.getId());
            userRepository.save(user);
            count++;
        }

        auditLogService.logEvent(adminUser.getId(), adminUser.getEmail(), adminUser.getOrganizationId(),
                "STUDENTS_IMPORTED", "ORGANIZATION", adminUser.getOrganizationId(), "Processed " + count + " student records.");

        return count;
    }

    private void verifyAdmin(User user) {
        if (user == null || user.getRole() != UserRole.ORG_ADMIN) {
            throw new AccessDeniedException("Only ORG_ADMIN can perform this action");
        }
    }
}
