package com.camflow.seed;

import com.camflow.auth.model.User;
import com.camflow.auth.repository.UserRepository;
import com.camflow.common.enums.AccountStatus;
import com.camflow.common.enums.UserRole;
import com.camflow.organization.model.Organization;
import com.camflow.organization.repository.OrganizationRepository;
import com.camflow.profile.model.*;
import com.camflow.profile.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final OrganizationRepository organizationRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final AdminProfileRepository adminProfileRepository;
    private final ManagerProfileRepository managerProfileRepository;
    private final MemberProfileRepository memberProfileRepository;
    private final RecruiterProfileRepository recruiterProfileRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (organizationRepository.count() == 0) {
            log.info("Initializing CamFlow Seed Data...");

            // 1. Create Organization
            Organization org = Organization.builder()
                    .collegeName("ABC University")
                    .organizationName("ABC University - Central Placement Cell")
                    .campusName("Main Campus")
                    .campusAddress("100 Knowledge Tech Parkway, Metro City, 600001")
                    .website("https://abc.edu.test")
                    .contactEmail("placements@abc.edu.test")
                    .contactPhone("+91 9876543210")
                    .departments(List.of("Computer Science & Engineering", "Information Technology", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering"))
                    .programs(List.of("B.Tech", "M.Tech", "MBA"))
                    .graduationBatches(List.of("2024", "2025", "2026", "2027"))
                    .build();
            org = organizationRepository.save(org);
            log.info("Seeded Organization: {}", org.getOrganizationName());

            String defaultPassHash = passwordEncoder.encode("Password123!");

            // 2. Admin User
            User adminUser = User.builder()
                    .email("admin@camflow.test")
                    .passwordHash(defaultPassHash)
                    .role(UserRole.ORG_ADMIN)
                    .organizationId(org.getId())
                    .campusId("Main Campus")
                    .accountStatus(AccountStatus.ACTIVE)
                    .emailVerified(true)
                    .build();
            adminUser = userRepository.save(adminUser);

            AdminProfile adminProfile = AdminProfile.builder()
                    .userId(adminUser.getId())
                    .organizationId(org.getId())
                    .name("Dr. Rajesh Sharma")
                    .email("admin@camflow.test")
                    .mobileNumber("+91 9876500001")
                    .designation("Head of Institutional Placements")
                    .bio("Leading placement operations and corporate outreach for ABC University.")
                    .linkedin("https://linkedin.com/in/rajesh-sharma-camflow")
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
                    .campusId("Main Campus")
                    .accountStatus(AccountStatus.ACTIVE)
                    .emailVerified(true)
                    .build();
            managerUser = userRepository.save(managerUser);

            ManagerProfile managerProfile = ManagerProfile.builder()
                    .userId(managerUser.getId())
                    .organizationId(org.getId())
                    .name("Ananya Verma")
                    .email("manager@camflow.test")
                    .mobileNumber("+91 9876500002")
                    .designation("Senior Placement Officer")
                    .role("ORG_MANAGER")
                    .bio("Managing tech and engineering placement team drives.")
                    .linkedin("https://linkedin.com/in/ananya-verma-camflow")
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
                    .campusId("Main Campus")
                    .accountStatus(AccountStatus.ACTIVE)
                    .emailVerified(true)
                    .build();
            memberUser = userRepository.save(memberUser);

            MemberProfile memberProfile = MemberProfile.builder()
                    .userId(memberUser.getId())
                    .organizationId(org.getId())
                    .name("Siddharth Rao")
                    .email("member@camflow.test")
                    .mobileNumber("+91 9876500003")
                    .designation("Placement Coordinator")
                    .role("ORG_MEMBER")
                    .assignedManagerId(managerUser.getId())
                    .bio("Coordinating IT and CS placement communications.")
                    .linkedin("https://linkedin.com/in/siddharth-rao-camflow")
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
                    .bio("Hiring top software engineering graduates across India.")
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
                    .campusId("Main Campus")
                    .accountStatus(AccountStatus.ACTIVE)
                    .emailVerified(true)
                    .build();
            studentUser = userRepository.save(studentUser);

            StudentProfile studentProfile = StudentProfile.builder()
                    .userId(studentUser.getId())
                    .organizationId(org.getId())
                    .rollNumber("21CS001")
                    .name("Arun Kumar")
                    .department("Computer Science & Engineering")
                    .graduationYear(2026)
                    .email("student@camflow.test")
                    .mobileNumber("+91 9876500005")
                    .ugCgpa(8.75)
                    .sslcPercentage(94.2)
                    .hscPercentage(91.8)
                    .gender("Male")
                    .hostelOrDayScholar("Day Scholar")
                    .github("https://github.com/arunkumar-dev")
                    .linkedin("https://linkedin.com/in/arunkumar-21cs001")
                    .portfolio("https://arunkumar.dev")
                    .resumeLink("https://drive.google.com/file/d/demo-resume/view")
                    .build();
            studentProfile = studentProfileRepository.save(studentProfile);
            studentUser.setProfileId(studentProfile.getId());
            userRepository.save(studentUser);

            log.info("CamFlow Seed Data Completed Successfully!");
            log.info("Test Accounts (Password: Password123!):");
            log.info("  Admin: admin@camflow.test");
            log.info("  Manager: manager@camflow.test");
            log.info("  Member: member@camflow.test");
            log.info("  Recruiter: recruiter@camflow.test");
            log.info("  Student: student@camflow.test");
        }
    }
}
