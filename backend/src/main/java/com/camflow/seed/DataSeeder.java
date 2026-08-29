package com.camflow.seed;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.enums.AccountStatus;
import com.camflow.common.enums.UserRole;
import com.camflow.organization.model.Department;
import com.camflow.organization.model.Organization;
import com.camflow.organization.repository.DepartmentRepository;
import com.camflow.organization.repository.OrganizationRepository;
import com.camflow.profile.model.*;
import com.camflow.profile.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

import com.camflow.organization.model.Program;
import com.camflow.organization.repository.ProgramRepository;
import com.camflow.user.model.AccessRequest;
import com.camflow.user.repository.AccessRequestRepository;
import com.camflow.placement.model.*;
import com.camflow.placement.repository.*;
import com.camflow.notification.model.Notification;
import com.camflow.notification.repository.NotificationRepository;
import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

        private final UserRepository userRepository;
        private final OrganizationRepository organizationRepository;
        private final DepartmentRepository departmentRepository;
        private final StudentProfileRepository studentProfileRepository;
        private final AdminProfileRepository adminProfileRepository;
        private final ManagerProfileRepository managerProfileRepository;
        private final MemberProfileRepository memberProfileRepository;
        private final RecruiterProfileRepository recruiterProfileRepository;
        private final ProgramRepository programRepository;
        private final AccessRequestRepository accessRequestRepository;
        private final CompanyRepository companyRepository;
        private final JobRepository jobRepository;
        private final PlacementDriveRepository driveRepository;
        private final NotificationRepository notificationRepository;
        private final JobApplicationRepository jobApplicationRepository;
        private final PasswordEncoder passwordEncoder;

        @Override
        public void run(String... args) throws Exception {
                if (organizationRepository.count() == 0) {
                        log.info("Initializing RGU CamFlow Seed Data...");

                        // 1. Create Rathinam Global Deemed to be University Organization
                        Organization org = Organization.builder()
                                        .collegeName("Rathinam Global Deemed to be University")
                                        .organizationName(
                                                        "Rathinam Global Deemed to be University (RGU) - Training & Placement Cell")
                                        .campusName("Rathinam Tech Zone Campus")
                                        .campusAddress("Pollachi Road, Eachanari, Coimbatore, Tamil Nadu 641021")
                                        .website("https://rathinamgroup.edu.in")
                                        .contactEmail("placements@rathinam.in")
                                        .contactPhone("+91 422 4040909")
                                        .departments(List.of(
                                                        "Commerce", "Management", "Geography", "Geology",
                                                        "Agricultural Economics", "Agricultural Engineering",
                                                        "Agronomy", "Horticulture",
                                                        "Chemistry", "Mathematics", "Physics", "Statistics",
                                                        "Computer Science & Engineering", "Electronics & Communication",
                                                        "Food Technology",
                                                        "English", "Hindi", "Law", "Botany", "Zoology"))
                                        .programs(List.of("B.Tech", "M.Tech", "MBA", "B.Sc", "M.Sc", "MA", "Ph.D"))
                                        .graduationBatches(List.of("2024", "2025", "2026", "2027"))
                                        .build();
                        org = organizationRepository.save(org);
                        log.info("Seeded Organization: {}", org.getOrganizationName());

                        String defaultPassHash = passwordEncoder.encode("Password123!");

                        // Seed RGU Verified Departments into MongoDB
                        seedRguDepartments(org.getId());

                        // 2. Admin User
                        User adminUser = User.builder()
                                        .email("admin@camflow.test")
                                        .passwordHash(defaultPassHash)
                                        .role(UserRole.ORG_ADMIN)
                                        .organizationId(org.getId())
                                        .campusId("RGU Campus")
                                        .accountStatus(AccountStatus.ACTIVE)
                                        .emailVerified(true)
                                        .build();
                        adminUser = userRepository.save(adminUser);

                        AdminProfile adminProfile = AdminProfile.builder()
                                        .userId(adminUser.getId())
                                        .organizationId(org.getId())
                                        .name("Dr. Tana Yab")
                                        .email("admin@camflow.test")
                                        .mobileNumber("+91 9436000001")
                                        .designation("Head of Training & Placement, RGU")
                                        .bio("Overseeing university career opportunities, corporate outreach, and campus placement drives at RGU.")
                                        .linkedin("https://linkedin.com/in/tana-yab-rgu")
                                        .build();
                        adminProfile = adminProfileRepository.save(adminProfile);
                        adminUser.setProfileId(adminProfile.getId());
                        userRepository.save(adminUser);

                        org.setCreatedBy(adminUser.getId());
                        organizationRepository.save(org);

                        // 3. Manager User
                        User managerUser = User.builder()
                                        .email("manager@camflow.test")
                                        .passwordHash(defaultPassHash)
                                        .role(UserRole.ORG_MANAGER)
                                        .organizationId(org.getId())
                                        .campusId("RGU Campus")
                                        .accountStatus(AccountStatus.ACTIVE)
                                        .emailVerified(true)
                                        .build();
                        managerUser = userRepository.save(managerUser);

                        ManagerProfile managerProfile = ManagerProfile.builder()
                                        .userId(managerUser.getId())
                                        .organizationId(org.getId())
                                        .name("Koj Tadar")
                                        .email("manager@camflow.test")
                                        .mobileNumber("+91 9436000002")
                                        .designation("Placement Manager (Engineering & Science)")
                                        .role("ORG_MANAGER")
                                        .bio("Managing tech and core engineering placement drives for RGU students.")
                                        .linkedin("https://linkedin.com/in/koj-tadar-rgu")
                                        .build();
                        managerProfile = managerProfileRepository.save(managerProfile);
                        managerUser.setProfileId(managerProfile.getId());
                        userRepository.save(managerUser);

                        // 4. Member User
                        User memberUser = User.builder()
                                        .email("member@camflow.test")
                                        .passwordHash(defaultPassHash)
                                        .role(UserRole.ORG_MEMBER)
                                        .organizationId(org.getId())
                                        .campusId("RGU Campus")
                                        .accountStatus(AccountStatus.ACTIVE)
                                        .emailVerified(true)
                                        .build();
                        memberUser = userRepository.save(memberUser);

                        MemberProfile memberProfile = MemberProfile.builder()
                                        .userId(memberUser.getId())
                                        .organizationId(org.getId())
                                        .name("Nabam Riya")
                                        .email("member@camflow.test")
                                        .mobileNumber("+91 9436000003")
                                        .designation("Placement Coordinator")
                                        .role("ORG_MEMBER")
                                        .assignedManagerId(managerUser.getId())
                                        .bio("Coordinating student registration and drive logistics.")
                                        .linkedin("https://linkedin.com/in/nabam-riya-rgu")
                                        .build();
                        memberProfile = memberProfileRepository.save(memberProfile);
                        memberUser.setProfileId(memberProfile.getId());
                        userRepository.save(memberUser);

                        // 5. Recruiter User
                        User recruiterUser = User.builder()
                                        .email("recruiter@camflow.test")
                                        .passwordHash(defaultPassHash)
                                        .role(UserRole.RECRUITER)
                                        .accountStatus(AccountStatus.ACTIVE)
                                        .emailVerified(true)
                                        .build();
                        recruiterUser = userRepository.save(recruiterUser);

                        RecruiterProfile recruiterProfile = RecruiterProfile.builder()
                                        .userId(recruiterUser.getId())
                                        .name("Vikram Malhotra")
                                        .email("recruiter@camflow.test")
                                        .mobileNumber("+91 9876500004")
                                        .designation("University Talent Acquisition Lead")
                                        .company("Nexus Tech Innovations")
                                        .role("RECRUITER")
                                        .bio("Hiring top engineering and science graduates from premier universities.")
                                        .linkedin("https://linkedin.com/in/vikram-malhotra-camflow")
                                        .build();
                        recruiterProfile = recruiterProfileRepository.save(recruiterProfile);
                        recruiterUser.setProfileId(recruiterProfile.getId());
                        userRepository.save(recruiterUser);

                        // 6. Student User
                        User studentUser = User.builder()
                                        .email("student@camflow.test")
                                        .passwordHash(defaultPassHash)
                                        .role(UserRole.STUDENT)
                                        .organizationId(org.getId())
                                        .campusId("RGU Campus")
                                        .accountStatus(AccountStatus.ACTIVE)
                                        .emailVerified(true)
                                        .build();
                        studentUser = userRepository.save(studentUser);

                        StudentProfile studentProfile = StudentProfile.builder()
                                        .userId(studentUser.getId())
                                        .organizationId(org.getId())
                                        .rollNumber("22CSE001")
                                        .name("Bumang Pertin")
                                        .department("Computer Science & Engineering")
                                        .graduationYear(2026)
                                        .email("student@camflow.test")
                                        .mobileNumber("+91 9436000005")
                                        .ugCgpa(8.85)
                                        .sslcPercentage(92.4)
                                        .hscPercentage(90.1)
                                        .gender("Male")
                                        .hostelOrDayScholar("Hosteller")
                                        .github("https://github.com/bumangpertin")
                                        .linkedin("https://linkedin.com/in/bumangpertin")
                                        .portfolio("https://bumangpertin.dev")
                                        .resumeLink("https://drive.google.com/file/d/rgu-student-resume/view")
                                        .build();
                        studentProfile = studentProfileRepository.save(studentProfile);
                        studentUser.setProfileId(studentProfile.getId());
                        userRepository.save(studentUser);

                        // 7. Seed Initial Programs, Access Requests, Companies, Jobs, and Placement
                        // Drives
                        seedProgramsAndPlacements(org.getId());

                        log.info("RGU Seed Data Initialized Successfully!");
                }
        }

        private void seedRguDepartments(String orgId) {
                List<Department> rguDepts = List.of(
                                // Faculty of Commerce & Management
                                new Department(orgId, "Faculty of Commerce & Management", "Department of Commerce",
                                                "COMM"),
                                new Department(orgId, "Faculty of Commerce & Management", "Department of Management",
                                                "MGMT"),

                                // Faculty of Environmental Sciences
                                new Department(orgId, "Faculty of Environmental Sciences", "Department of Geography",
                                                "GEOG"),
                                new Department(orgId, "Faculty of Environmental Sciences", "Department of Geology",
                                                "GEOL"),

                                // Faculty of Agricultural Sciences
                                new Department(orgId, "Faculty of Agricultural Sciences",
                                                "Department of Agricultural Economics", "AGEC"),
                                new Department(orgId, "Faculty of Agricultural Sciences",
                                                "Department of Agricultural Engineering", "AGEN"),
                                new Department(orgId, "Faculty of Agricultural Sciences",
                                                "Department of Agricultural Extension & Communication", "AGEX"),
                                new Department(orgId, "Faculty of Agricultural Sciences", "Department of Agronomy",
                                                "AGRO"),
                                new Department(orgId, "Faculty of Agricultural Sciences", "Department of Entomology",
                                                "ENTO"),
                                new Department(orgId, "Faculty of Agricultural Sciences",
                                                "Department of Genetics and Plant Breeding", "GPB"),
                                new Department(orgId, "Faculty of Agricultural Sciences", "Department of Horticulture",
                                                "HORT"),
                                new Department(orgId, "Faculty of Agricultural Sciences",
                                                "Department of Plant Pathology", "PATH"),
                                new Department(orgId, "Faculty of Agricultural Sciences",
                                                "Department of Soil Science and Agricultural Chemistry", "SSAC"),

                                // Faculty of Basic Sciences
                                new Department(orgId, "Faculty of Basic Sciences", "Department of Chemistry", "CHEM"),
                                new Department(orgId, "Faculty of Basic Sciences", "Department of Mathematics", "MATH"),
                                new Department(orgId, "Faculty of Basic Sciences", "Department of Physics", "PHYS"),
                                new Department(orgId, "Faculty of Basic Sciences", "Department of Statistics", "STAT"),

                                // Faculty of Communication Studies
                                new Department(orgId, "Faculty of Communication Studies",
                                                "Department of Library and Information Science", "LIS"),
                                new Department(orgId, "Faculty of Communication Studies",
                                                "Department of Mass Communication", "MASS"),

                                // Faculty of Education
                                new Department(orgId, "Faculty of Education", "Department of Education", "EDU"),

                                // Faculty of Engineering & Technology
                                new Department(orgId, "Faculty of Engineering & Technology",
                                                "Department of Computer Science & Engineering", "CSE"),
                                new Department(orgId, "Faculty of Engineering & Technology",
                                                "Department of Electronics & Communication", "ECE"),
                                new Department(orgId, "Faculty of Engineering & Technology",
                                                "Department of Food Technology", "FOOD"),

                                // Faculty of Languages
                                new Department(orgId, "Faculty of Languages", "Department of English", "ENG"),
                                new Department(orgId, "Faculty of Languages", "Department of Hindi", "HIN"),

                                // Faculty of Law
                                new Department(orgId, "Faculty of Law", "Department of Law", "LAW"),

                                // Faculty of Life Sciences
                                new Department(orgId, "Faculty of Life Sciences",
                                                "Centre with Potential for Excellence in Biodiversity", "BIOD"),
                                new Department(orgId, "Faculty of Life Sciences", "Department of Botany", "BOT"),
                                new Department(orgId, "Faculty of Life Sciences", "Department of Zoology", "ZOO"),

                                // Faculty of Physical Education & Sports Science
                                new Department(orgId, "Faculty of Physical Education & Sports Science",
                                                "Department of Physical Education", "PED"),
                                new Department(orgId, "Faculty of Physical Education & Sports Science",
                                                "Department of Sports Biomechanics", "SBM"),
                                new Department(orgId, "Faculty of Physical Education & Sports Science",
                                                "Department of Sports Physiology", "SPHY"),
                                new Department(orgId, "Faculty of Physical Education & Sports Science",
                                                "Department of Sports Psychology", "SPSY"),
                                new Department(orgId, "Faculty of Physical Education & Sports Science",
                                                "Department of Strength Training and Conditioning", "STC"),

                                // Faculty of Social Sciences
                                new Department(orgId, "Faculty of Social Sciences",
                                                "Arunachal Institute of Tribal Studies", "AITS"),
                                new Department(orgId, "Faculty of Social Sciences", "Department of Anthropology",
                                                "ANTH"),
                                new Department(orgId, "Faculty of Social Sciences", "Department of Economics", "ECON"),
                                new Department(orgId, "Faculty of Social Sciences", "Department of History", "HIST"),
                                new Department(orgId, "Faculty of Social Sciences",
                                                "Department of National Security Studies", "NSS"),
                                new Department(orgId, "Faculty of Social Sciences", "Department of Political Science",
                                                "POLS"),
                                new Department(orgId, "Faculty of Social Sciences", "Department of Psychology", "PSYC"),
                                new Department(orgId, "Faculty of Social Sciences", "Department of Social Work", "SW"),
                                new Department(orgId, "Faculty of Social Sciences", "Department of Sociology", "SOC"),
                                new Department(orgId, "Faculty of Social Sciences", "Institute of Distance Education",
                                                "IDE"),

                                // Faculty of Visual & Performing Arts
                                new Department(orgId, "Faculty of Visual & Performing Arts",
                                                "Department of Fine Arts and Music", "FAM"));

                departmentRepository.saveAll(rguDepts);
                log.info("Seeded {} Official RGU Departments", rguDepts.size());
        }

        private void seedProgramsAndPlacements(String orgId) {
                // Programs
                Program p1 = Program.builder()
                                .organizationId(orgId)
                                .departmentName("Department of Computer Science & Engineering")
                                .programName("B.Tech Computer Science & Engineering")
                                .degree("B.Tech")
                                .durationYears(4)
                                .graduationYear(2026)
                                .active(true)
                                .build();

                Program p2 = Program.builder()
                                .organizationId(orgId)
                                .departmentName("Department of Management")
                                .programName("MBA Master of Business Administration")
                                .degree("MBA")
                                .durationYears(2)
                                .graduationYear(2026)
                                .active(true)
                                .build();
                programRepository.saveAll(List.of(p1, p2));

                // Access Requests
                AccessRequest req1 = AccessRequest.builder()
                                .organizationId(orgId)
                                .campusId("Rathinam Tech Zone Campus")
                                .studentName("Karthik Raja")
                                .email("karthik.22cse@rathinam.in")
                                .rollNumber("22CSE045")
                                .department("Department of Computer Science & Engineering")
                                .status("PENDING")
                                .build();
                accessRequestRepository.save(req1);

                // Companies
                Company c1 = Company.builder()
                                .organizationId(orgId)
                                .companyName("Nexus Tech Innovations")
                                .industry("Information Technology")
                                .website("https://nexustech.io")
                                .contactEmail("campus@nexustech.io")
                                .contactPhone("+91 9876543210")
                                .location("Coimbatore / Bangalore")
                                .status("WARM")
                                .createdByName("admin@camflow.test")
                                .createdByRole("ORG_ADMIN")
                                .build();

                Company c2 = Company.builder()
                                .organizationId(orgId)
                                .companyName("Zeta Financial Analytics")
                                .industry("FinTech & Banking")
                                .website("https://zetaanalytics.com")
                                .contactEmail("hr@zetaanalytics.com")
                                .contactPhone("+91 9123456789")
                                .location("Chennai")
                                .status("hot")
                                .createdByName("admin@camflow.test")
                                .createdByRole("ORG_ADMIN")
                                .build();
                companyRepository.saveAll(List.of(c1, c2));

                // Jobs
                Job j1 = Job.builder()
                                .organizationId(orgId)
                                .companyId(c1.getId())
                                .companyName("Nexus Tech Innovations")
                                .jobTitle("Associate Software Development Engineer (SDE-1)")
                                .jobDescription("Full-stack development role across Java, Spring Boot, React, and AWS cloud infrastructure.")
                                .location("Coimbatore Tech Park")
                                .ctcLpa(8.5)
                                .eligibleDepartments(List.of("Department of Computer Science & Engineering",
                                                "Department of Electronics & Communication"))
                                .eligibleGraduationYears(List.of(2026))
                                .minCgpa(7.5)
                                .status("OPEN")
                                .applicationsCount(12)
                                .createdByName("admin@camflow.test")
                                .createdByRole("ORG_ADMIN")
                                .build();
                jobRepository.save(j1);

                // Placement Drives
                PlacementDrive drive1 = PlacementDrive.builder()
                                .organizationId(orgId)
                                .campusId("Rathinam Tech Zone Campus")
                                .companyId(c1.getId())
                                .companyName("Nexus Tech Innovations")
                                .jobId(j1.getId())
                                .jobTitle("Associate Software Development Engineer (SDE-1)")
                                .driveDate(Instant.now().plus(7, ChronoUnit.DAYS))
                                .venue("RGU Main Auditorium, Tech Zone Campus")
                                .status("SCHEDULED")
                                .totalApplicants(12)
                                .shortlistedCount(8)
                                .selectedCount(4)
                                .offersCount(4)
                                .placedCount(4)
                                .highestCtc(8.5)
                                .averageCtc(8.5)
                                .build();
                driveRepository.save(drive1);

                // Notifications
                Notification n1 = Notification.builder()
                                .organizationId(orgId)
                                .targetRole("ORG_ADMIN")
                                .title("New Student Access Request")
                                .message("Student Karthik Raja (22CSE045) requested portal access approval.")
                                .category("APPROVALS")
                                .read(false)
                                .build();
                notificationRepository.save(n1);

                // Seed Sample Applications
                if (jobApplicationRepository.count() == 0) {
                        JobApplication app1 = JobApplication.builder()
                                        .organizationId(orgId)
                                        .jobId(j1.getId())
                                        .companyId(c1.getId())
                                        .companyName("Nexus Tech Innovations")
                                        .jobTitle("Associate Software Development Engineer (SDE-1)")
                                        .studentName("Ananya Sharma")
                                        .rollNumber("22CS104")
                                        .department("Department of Computer Science & Engineering")
                                        .cgpa(8.92)
                                        .email("ananya.sharma@rgu.ac.in")
                                        .mobileNumber("+91 9876501234")
                                        .atsScore(94)
                                        .stage("SHORTLISTED")
                                        .build();

                        JobApplication app2 = JobApplication.builder()
                                        .organizationId(orgId)
                                        .jobId(j1.getId())
                                        .companyId(c1.getId())
                                        .companyName("Nexus Tech Innovations")
                                        .jobTitle("Associate Software Development Engineer (SDE-1)")
                                        .studentName("Karthik Raja")
                                        .rollNumber("22IT045")
                                        .department("Department of Computer Science & Engineering")
                                        .cgpa(8.45)
                                        .email("karthik.raja@rgu.ac.in")
                                        .mobileNumber("+91 9876505678")
                                        .atsScore(88)
                                        .stage("INTERVIEW_SCHEDULED")
                                        .build();

                        JobApplication app3 = JobApplication.builder()
                                        .organizationId(orgId)
                                        .jobId(j1.getId())
                                        .companyId(c2.getId())
                                        .companyName("Zeta Financial Analytics")
                                        .jobTitle("FinTech Analyst")
                                        .studentName("Priya Venkatesh")
                                        .rollNumber("22CS210")
                                        .department("Department of Management")
                                        .cgpa(9.15)
                                        .email("priya.venkatesh@rgu.ac.in")
                                        .mobileNumber("+91 9876509012")
                                        .atsScore(96)
                                        .stage("SELECTED")
                                        .build();

                        jobApplicationRepository.saveAll(List.of(app1, app2, app3));
                }
        }
}