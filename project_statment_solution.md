# CamFlow — AI-Powered Placement Management Portal

## 1. Problem Statement

Educational institutions often manage campus placement activities using spreadsheets, emails, documents, and multiple disconnected systems. This spreadsheet-driven approach makes it difficult to maintain accurate student and company information, track recruitment activities, manage placement drives, control user access, and generate reliable placement reports.

Placement teams need to manage multiple stakeholders, including organization administrators, placement managers, placement members, students, and recruiters. Each stakeholder requires different levels of access to student, company, job, recruitment, and reporting information.

The absence of a centralized system creates several challenges:

* Student information is maintained manually and may become outdated or duplicated.
* Company information is scattered across spreadsheets and documents.
* Placement members have difficulty tracking company engagement and recruitment progress.
* Job Descriptions (JDs) are not centrally managed.
* Students may not have a single platform to discover and apply for eligible campus jobs.
* Recruiters may receive more student information than they actually require.
* Managers have limited visibility into the work performed by placement members.
* Approval and clarification workflows are difficult to track.
* Placement reports require significant manual effort.
* Company-wise, department-wise, drive-wise, and overall placement reports are difficult to generate.
* Identifying students who are yet to be placed requires manual filtering.
* There is no intelligent system for generating student, company, and placement summaries.
* Access control is difficult when multiple organizational roles are involved.

CamFlow aims to transform this spreadsheet-driven placement process into a centralized, secure, role-based, and AI-powered placement management platform.

---

# 2. Proposed Solution

**CamFlow** is an AI-powered placement portal that centralizes the complete institutional placement lifecycle.

The platform connects:

```text
Organization
     ↓
Placement Team
     ↓
Companies
     ↓
Job Descriptions
     ↓
Placement Drives
     ↓
Eligible Students
     ↓
Applications
     ↓
Recruitment Process
     ↓
Offers
     ↓
Placement
     ↓
Reports & Analytics
```

CamFlow provides separate interfaces and permissions for:

* Organization Admin
* Organization Manager
* Organization Member
* Recruiter
* Student

The platform uses role-based access control so that every user can access only the information and operations required for their role.

---

# 3. Product Vision

> **CamFlow transforms institutional placement management from a spreadsheet-driven process into an intelligent, centralized, automated, and role-based digital platform.**

The goal is to make placement operations:

* Centralized
* Automated
* Secure
* Transparent
* Data-driven
* AI-assisted
* Easy to manage
* Easy to report

---

# 4. Organization Management

CamFlow allows an Organization Admin to create and configure an institution.

## Organization Setup

The Admin can configure:

* College name
* Organization name
* Campus name
* Campus address
* Departments
* Programs
* Graduation batches
* Organization users
* Placement structure

Example:

```text
Organization
└── Campus
    ├── CSE
    ├── IT
    ├── ECE
    ├── EEE
    └── Mechanical
```

This organizational structure becomes the foundation for student management, job eligibility, placement drives, and reports.

---

# 5. Role Hierarchy

CamFlow supports multiple roles.

```text
Organization Admin
        │
        ↓
Organization Manager
        │
        ↓
Organization Member
```

Students and recruiters operate as separate stakeholders.

```text
Organization
     │
     ├── Placement Team
     │      ├── Admin
     │      ├── Manager
     │      └── Member
     │
     ├── Students
     │
     └── Recruiters
```

---

# 6. Organization Admin

The Organization Admin has organization-level control.

## Responsibilities

The Admin can:

* Create organization
* Configure campus
* Configure departments
* Configure programs
* Configure batches
* Assign Organization Managers
* Manage Organization Members
* Import student data
* View organization-level placement information
* Manage permissions
* Approve or reject important changes
* View authorized reports
* Monitor placement activities
* View organization analytics
* Manage organization settings
* View audit information

The Admin has the highest level of access within the organization.

---

# 7. Organization Manager

The Organization Manager operates under the Organization Admin.

## Responsibilities

The Manager can:

* Manage assigned placement teams
* View Organization Members
* Monitor member activities
* View company activities
* Review submitted changes
* Request clarification
* Approve permitted changes
* Monitor placement drives
* View authorized student information
* View authorized reports
* Coordinate with recruiters
* Monitor company status

The Manager provides supervision over Organization Members.

---

# 8. Organization Member

Organization Members are the primary operational users of the placement database.

They can manage company and placement information according to their assigned permissions.

## Company Operations

Members can:

* Create companies
* View companies
* Edit companies
* Update company information
* Add contact information
* Add company website
* Add company location
* Add company address
* Add company size
* Add number of employees
* Add CTC
* Add Job Description
* Create placement drives
* Update drive information
* Forward company information
* Request approval
* Request clarification

---

# 9. Company Lifecycle

CamFlow manages company engagement through defined statuses.

```text
COLD
  ↓
WARM
  ↓
HARD
  ↓
DRIVE COMPLETED
```

## COLD

The company is present in the placement database but there is no active recruitment engagement.

## WARM

The institution has an active communication or potential recruitment relationship with the company.

## HARD

The company is actively engaged in recruitment or a placement drive is being planned.

## DRIVE COMPLETED

The recruitment drive has been completed.

---

# 10. Job Description Management

Organization Members can create or add Job Descriptions for companies.

A JD can contain:

* Company
* Job role
* Job description
* Required skills
* Preferred skills
* Eligible departments
* Qualification
* Minimum CGPA
* Graduation year
* Backlog requirements
* Job location
* Work mode
* CTC
* Number of vacancies
* Selection process
* Recruitment rounds

A Job Description is not mandatory for a COLD company.

If a JD is added to a COLD company, CamFlow should trigger the appropriate status-change workflow rather than silently changing the status.

---

# 11. Company Information

Each company record can contain:

```text
Company Name
Location
Website
Contact Person
Email
Phone
Company Size
Number of Employees
Company Status
Company Address
Industry
CTC
Job Roles
JD
Drive Information
```

## Address Auto-Fetch

CamFlow can support:

```text
Company Name
      ↓
External Data Lookup
      ↓
Company Address
Website
Location
Contact Information
```

If automatic lookup is unsuccessful, the placement member can manually enter the information.

The system should maintain whether information was:

```text
AUTO-FETCHED
```

or

```text
MANUALLY ENTERED
```

---

# 12. Approval and Forward Workflow

Company information should support controlled workflows.

```text
Organization Member
        ↓
Create / Edit Company
        ↓
Submit / Forward
        ↓
Organization Manager
        ↓
Review
   ┌────┼────┐
   ↓    ↓    ↓
Approve Reject Clarification
```

Important actions can generate notifications for authorized users.

Example:

```text
New Company Forwarded

Company: ABC Technologies
Status: WARM
Created By: Organization Member

Action Required:
Review Company
```

---

# 13. Recruiter Management

Recruiters represent companies and interact with the institutional placement team.

Recruiters should not have unrestricted access to the complete student database.

Their access should be limited to the recruitment drives and students they are authorized to handle.

```text
Company
   ↓
Recruiter
   ↓
Placement Drive
   ↓
Eligible Students
   ↓
Applications
   ↓
Selection
```

Recruiters can work with:

* Company information
* Job Description
* Recruitment drive
* Eligible candidates
* Candidate applications
* Recruitment status
* Selection results

---

# 14. Student Registration

Students can independently register and log in to CamFlow.

```text
Student
   ↓
Register
   ↓
Verify Account
   ↓
Login
   ↓
Complete Profile
```

Students can view and manage their permitted profile information.

---

# 15. Student Import

Organization Admins can bulk-import students.

Supported import process:

```text
Excel / CSV
     ↓
Upload
     ↓
Validate
     ↓
Preview
     ↓
Import
     ↓
Student Database
```

Imported student data can later be linked to a student's registered CamFlow account.

A unique institutional identifier such as:

```text
Organization ID + Roll Number
```

should be used to prevent duplicate student accounts.

---

# 16. Student Database

The student database can contain:

### Academic Information

* Roll number
* Name
* Department
* Gender
* Hostel / Day Scholar
* SSLC percentage
* HSC percentage
* UG CGPA
* PG CGPA
* Graduation year

### Professional Information

* GitHub
* LinkedIn
* Portfolio
* Resume
* Self-introduction
* Professional photo

### Contact Information

* Email
* Mobile number

---

# 17. Student Profile

Each student has a centralized profile.

```text
Student Profile
│
├── Personal Details
├── Academic Details
├── Skills
├── Projects
├── Resume
├── GitHub
├── LinkedIn
├── Portfolio
├── Self Introduction
├── Professional Photo
├── Applications
└── Placement History
```

---

# 18. Campus-Only Job Access

Students should only be able to view jobs belonging to their own organization and campus.

Every placement drive should therefore contain:

```text
organization_id
campus_id
```

Example:

```text
Student
Organization = ABC University
Campus = Main Campus
```

The student can only access jobs published for:

```text
ABC University
Main Campus
```

Jobs belonging to another institution or campus must not appear.

---

# 19. Department-Based Job Eligibility

Organization Members can define which departments are eligible for a job.

Example:

```text
Company:
ABC Technologies

Role:
Software Engineer

Eligible Departments:
✓ CSE
✓ IT
✓ AIML
✗ ECE
✗ EEE

Minimum CGPA:
7.0

Graduation:
2026
```

CamFlow automatically filters eligible students.

```text
All Campus Students
        ↓
Organization Filter
        ↓
Campus Filter
        ↓
Graduation Filter
        ↓
Department Filter
        ↓
CGPA Filter
        ↓
Eligibility Rules
        ↓
Eligible Students
```

---

# 20. Student Job Application

Students can apply directly through CamFlow.

```text
Student Login
     ↓
Available Jobs
     ↓
View Job
     ↓
View Company
     ↓
View JD
     ↓
Eligibility Check
     ↓
Apply
```

A student cannot apply to a drive for which they do not satisfy the configured eligibility criteria.

---

# 21. Application Tracking

Students can track their recruitment progress.

Example:

```text
Applied
   ↓
Shortlisted
   ↓
Assessment
   ↓
Technical Round
   ↓
HR Round
   ↓
Selected
   ↓
Offer
   ↓
Placed
```

Alternative outcomes can include:

```text
Rejected
Withdrawn
Offer Declined
```

---

# 22. Student Abstract

CamFlow uses AI to generate a concise student summary based on authorized student information.

The abstract can summarize:

* Academic performance
* Skills
* Projects
* Certifications
* Professional links
* Resume information
* Placement readiness

The abstract should be generated from structured data rather than requiring manual writing.

---

# 23. Company Abstract

CamFlow can generate an AI-powered company abstract.

The abstract can summarize:

* Company
* Industry
* Location
* Recruitment role
* Required skills
* Eligibility
* CTC
* Recruitment process
* Current company status

---

# 24. Placement Abstract

CamFlow can generate a placement-specific abstract for a student.

It can include:

* Companies applied to
* Shortlisted companies
* Recruitment stages completed
* Selected companies
* Rejected applications
* Offers
* CTC
* Placement date
* Placement status

Example flow:

```text
Student
   ↓
Placement History
   ↓
AI Analysis
   ↓
Placement Abstract
```

---

# 25. Placement History

CamFlow should maintain a complete history of student recruitment activity.

```text
Student
│
├── ABC Technologies
│    ├── Applied
│    ├── Shortlisted
│    └── Selected
│
├── XYZ Systems
│    ├── Applied
│    └── Rejected
│
└── TechCorp
     └── Applied
```

This allows authorized placement users to understand what companies and recruitment processes each student has completed.

---

# 26. Reports

CamFlow provides automated reports for authorized users.

## Drive Report

A completed placement drive can generate a downloadable report containing:

* S.No
* Roll number
* Student name
* Department
* Company name
* CTC
* Date
* Time

Example:

```text
CAMFLOW
PLACEMENT DRIVE REPORT

Company: ABC Technologies
Role: Software Engineer

S.No | Roll No | Name | Dept | Company | CTC | Date | Time
------------------------------------------------------------
1    | 21CS001 | Arun | CSE  | ABC     | 8LPA | ... | ...
2    | 21CS002 | Ravi | IT   | ABC     | 8LPA | ... | ...
```

Official reports can be generated as PDF and printed.

---

# 27. Overall Placement Report

The overall report provides organization-level placement information to authorized users.

It can contain:

* Total students
* Total placed students
* Yet-to-be-placed students
* Placement percentage
* Total companies
* Total drives
* Total offers
* Average CTC
* Highest CTC

---

# 28. Yet-to-be-Placed Report

CamFlow automatically identifies students who have not yet been placed.

```text
Student Database
       ↓
Placement Status
       ↓
NOT PLACED
       ↓
Yet-to-Be-Placed Report
```

The report can contain:

* Roll number
* Student name
* Department
* CGPA
* Skills
* Number of applications
* Last application
* Current placement status

This allows placement teams to identify students who may require additional opportunities or support.

---

# 29. Company-Wise Report

CamFlow provides company-level placement analytics.

```text
Company
   ↓
Drives
   ↓
Applicants
   ↓
Shortlisted
   ↓
Interviewed
   ↓
Selected
   ↓
Offers
```

Example metrics:

```text
Company: ABC Technologies

Total Drives:       3
Applicants:       420
Shortlisted:       80
Selected:           25
Offers:             25
Average CTC:      ₹8 LPA
Highest CTC:     ₹12 LPA
```

---

# 30. Department-Wise Report

Because the organization structure contains departments, CamFlow can generate department-level placement analytics.

```text
Department
    ↓
Total Students
    ↓
Eligible Students
    ↓
Applicants
    ↓
Selected
    ↓
Placed
    ↓
Placement Percentage
```

Example:

```text
CSE
Total Students: 500
Placed: 380
Not Placed: 120
Placement Rate: 76%

IT
Total Students: 300
Placed: 240
Not Placed: 60
Placement Rate: 80%
```

---

# 31. AI Capabilities

AI is integrated into CamFlow as an operational feature rather than only as a chatbot.

## AI Student Abstract

Generates student summaries.

## AI Company Abstract

Generates company summaries.

## AI Placement Abstract

Summarizes placement history.

## AI JD Extraction

Extracts structured information from uploaded JDs.

```text
JD Document
    ↓
AI Processing
    ↓
Job Role
Skills
Qualification
CGPA
Departments
CTC
Location
Selection Process
```

## AI Student-JD Matching

CamFlow can compare:

```text
Student Profile
       +
Job Description
       ↓
AI Matching
       ↓
Compatibility Score
```

The matching system can identify:

* Matching skills
* Missing skills
* Academic eligibility
* Relevant projects
* Overall suitability

---

# 32. Role-Based Access Control

CamFlow should use **Role + Permission + Scope**.

Example:

```text
Role:
ORG_MEMBER

Permission:
company.update

Scope:
Assigned Companies
```

This provides more control than simple role-based access.

---

# 33. Access Model

| Feature               | Student |     Recruiter | Org Member | Org Manager | Org Admin |
| --------------------- | ------: | ------------: | ---------: | ----------: | --------: |
| Own Profile           |     Yes |            No |         No |          No |      View |
| Register/Login        |     Yes |           Yes |        Yes |         Yes |       Yes |
| View Own Applications |     Yes |            No |         No |          No |       Yes |
| Apply for Jobs        |     Yes |            No |         No |          No |        No |
| View Campus Jobs      |     Yes |            No |        Yes |         Yes |       Yes |
| Company CRUD          |      No |       Limited |        Yes |         Yes |       Yes |
| JD Management         |    View | Company Scope |        Yes |         Yes |       Yes |
| Drive Management      |    View | Company Scope |        Yes |         Yes |       Yes |
| Student Database      |     Own |    Authorized | Authorized |  Authorized |      Full |
| Company Reports       |      No |    Own Drives | Authorized |         Yes |       Yes |
| Overall Reports       |      No |            No | Authorized |         Yes |       Yes |
| Organization Settings |      No |            No |         No |     Limited |       Yes |
| User Management       |      No |            No |         No |     Limited |       Yes |
| Student Import        |      No |            No |         No |     Limited |       Yes |

---

# 34. Security Model

CamFlow handles sensitive student and organizational information, so security is a core requirement.

The platform should implement:

* Role-Based Access Control
* Permission-based authorization
* Organization isolation
* Campus-level isolation
* Secure authentication
* Password hashing
* Session management
* Input validation
* Secure file uploads
* API authorization
* Audit logs
* Rate limiting
* HTTPS
* Data encryption
* Backup and recovery
* Least-privilege access

A recruiter should never be able to bypass the organization, campus, company, or drive scope through a direct API request.

---

# 35. Multi-Tenant Organization Isolation

CamFlow should be designed as a multi-organization system.

Example:

```text
Organization A
├── Campus A1
├── Students
├── Companies
└── Drives

Organization B
├── Campus B1
├── Students
├── Companies
└── Drives
```

Data from Organization A must never be exposed to Organization B.

The organization should be treated as a primary security boundary.

---

# 36. Main CamFlow Modules

```text
CAMFLOW
│
├── Authentication
│
├── Organization Management
│   ├── Organization
│   ├── Campus
│   ├── Departments
│   ├── Programs
│   └── Batches
│
├── User Management
│   ├── Organization Admin
│   ├── Organization Manager
│   ├── Organization Member
│   └── Recruiter
│
├── Student Management
│   ├── Student Registration
│   ├── Student Import
│   ├── Student Profile
│   ├── Student Abstract
│   └── Placement History
│
├── Company Management
│   ├── Company
│   ├── Contact
│   ├── Company Status
│   ├── Address
│   └── Company Abstract
│
├── Job Management
│   ├── JD
│   ├── Eligibility
│   └── AI JD Parser
│
├── Placement Drives
│   ├── Drive
│   ├── Applications
│   ├── Shortlisting
│   ├── Interviews
│   ├── Selection
│   └── Offers
│
├── AI
│   ├── Student Abstract
│   ├── Company Abstract
│   ├── Placement Abstract
│   ├── JD Extraction
│   └── Student-JD Matching
│
├── Reports
│   ├── Drive Report
│   ├── Company-Wise Report
│   ├── Department-Wise Report
│   ├── Overall Report
│   └── Yet-to-Be-Placed Report
│
└── Audit & Notifications
```

---

# 37. End-to-End CamFlow Workflow

```text
                         CAMFLOW
                            │
                            ↓
                  Organization Admin
                            │
                  Create Organization
                            │
                  Configure Campus
                            │
                  Configure Departments
                            │
                  Import Students
                            │
                Assign Organization Manager
                            │
                            ↓
                   Organization Manager
                            │
                  Assign / Manage Members
                            │
                            ↓
                   Organization Member
                            │
                     Add Company
                            │
                    Company Status
                            │
              ┌─────────────┼─────────────┐
              ↓             ↓             ↓
            COLD          WARM          HARD
                                          │
                                          ↓
                                      Add JD
                                          │
                                          ↓
                                   Create Drive
                                          │
                                  Define Eligibility
                                          │
                        ┌─────────────────┴───────────────┐
                        │                                 │
                     Department                         CGPA
                        │                                 │
                        └─────────────────┬───────────────┘
                                          ↓
                                   Eligible Students
                                          │
                                          ↓
                                      Students
                                          │
                                   Login / Register
                                          │
                                   View Campus Jobs
                                          │
                                       Apply
                                          │
                                          ↓
                                      Recruiter
                                          │
                              Recruitment Process
                                          │
                              ┌───────────┴───────────┐
                              ↓                       ↓
                          Selected                 Rejected
                              │
                              ↓
                            Offer
                              │
                              ↓
                       Drive Completed
                              │
                              ↓
                           Reports
                              │
               ┌──────────────┼───────────────┐
               ↓              ↓               ↓
          Drive Report   Company Report   Overall Report
                                               │
                                               ↓
                                     Yet-to-Be-Placed
```

---

# 38. Expected Outcome

CamFlow should replace fragmented spreadsheet-based placement operations with a centralized platform that provides:

1. **Centralized student database**
2. **Centralized company database**
3. **Campus-specific job discovery**
4. **Student self-registration and login**
5. **Admin bulk student import**
6. **Department-based eligibility**
7. **Company lifecycle management**
8. **JD and placement drive management**
9. **Recruiter integration**
10. **Role-based access control**
11. **Approval and clarification workflows**
12. **Real-time placement status tracking**
13. **AI-generated student/company/placement abstracts**
14. **AI-powered JD extraction**
15. **AI-based student-JD matching**
16. **Automated placement reports**
17. **Company-wise analytics**
18. **Department-wise analytics**
19. **Overall placement analytics**
20. **Yet-to-be-placed student identification**

---

# 39. Final Problem-Solution Statement

**CamFlow is an AI-powered, multi-tenant placement management portal that transforms institutional placement management from a spreadsheet-driven process into a centralized, secure, role-based, and intelligent digital ecosystem. It enables organizations to manage campuses, departments, students, companies, recruiters, job descriptions, placement drives, applications, selection processes, offers, and reports through a single platform.**

**By combining role-based access control, campus-specific job visibility, student self-registration, administrative student import, controlled company workflows, recruiter integration, automated reporting, and AI-powered placement intelligence, CamFlow aims to make institutional placement management more efficient, transparent, scalable, and data-driven.**
