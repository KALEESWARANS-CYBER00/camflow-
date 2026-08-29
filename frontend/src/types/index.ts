export type UserRole = 'STUDENT' | 'ORG_ADMIN' | 'ORG_MANAGER' | 'ORG_MEMBER' | 'RECRUITER';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  campusId?: string;
  profileId?: string;
  assignedManagerId?: string;
  accountStatus: string;
  emailVerified: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProfileCompletionResult {
  percentage: number;
  status: 'COMPLETE' | 'INCOMPLETE';
  missingRequiredFields: string[];
  completedRequiredCount: number;
  totalRequiredCount: number;
}

export interface StudentProfile {
  id?: string;
  userId?: string;
  organizationId?: string;
  rollNumber?: string;
  name?: string;
  department?: string;
  graduationYear?: number;
  email?: string;
  mobileNumber?: string;
  ugCgpa?: number;
  sslcPercentage?: number;
  hscPercentage?: number;
  gender?: string;
  hostelOrDayScholar?: string;
  pgCgpa?: number;
  github?: string;
  linkedin?: string;
  portfolio?: string;
  resumeLink?: string;
  selfIntroLink?: string;
  photoLink?: string;
  skills?: string[];
  placementStatus?: string;
  campus?: string;
  program?: string;
  certifications?: string[];
  resumes?: ResumeItem[];
  savedJobIds?: string[];
}


export interface ResumeItem {
  id: string;
  title: string;
  url: string;
  role?: string;
  isDefault?: boolean;
  createdAt?: string;
}

export interface StudentDashboardData {
  profileCompletion: ProfileCompletionResult;
  totalEligibleJobs: number;
  totalAppliedJobs: number;
  shortlistedCount: number;
  interviewCount: number;
  selectedCount: number;
  placedCount: number;
  recommendedJobs: Job[];
  recentApplications: JobApplication[];
}

export interface PlacementStatusData {
  status: 'PLACED' | 'IN_PROCESS' | 'NOT_PLACED';
  companyName?: string;
  jobTitle?: string;
  ctcLpa?: number;
  placedAt?: string;
  activeApplications: JobApplication[];
}

export interface EligibilityResult {
  eligible: boolean;
  reasons: string[];
}


export interface AdminProfile {
  id?: string;
  userId?: string;
  organizationId?: string;
  name?: string;
  email?: string;
  mobileNumber?: string;
  photoLink?: string;
  designation?: string;
  bio?: string;
  linkedin?: string;
}

export interface ManagerProfile {
  id?: string;
  userId?: string;
  organizationId?: string;
  name?: string;
  email?: string;
  mobileNumber?: string;
  role?: string;
  photoLink?: string;
  designation?: string;
  bio?: string;
  linkedin?: string;
}

export interface MemberProfile {
  id?: string;
  userId?: string;
  organizationId?: string;
  name?: string;
  email?: string;
  mobileNumber?: string;
  role?: string;
  assignedManagerId?: string;
  photoLink?: string;
  designation?: string;
  bio?: string;
  linkedin?: string;
}

export interface RecruiterProfile {
  id?: string;
  userId?: string;
  name?: string;
  email?: string;
  mobileNumber?: string;
  designation?: string;
  company?: string;
  role?: string;
  photoLink?: string;
  linkedin?: string;
  bio?: string;
}

export interface Organization {
  id?: string;
  collegeName: string;
  organizationName: string;
  campusName?: string;
  campusAddress?: string;
  website?: string;
  contactEmail?: string;
  contactPhone?: string;
  departments?: string[];
  programs?: string[];
  graduationBatches?: string[];
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Department {
  id: string;
  organizationId: string;
  facultyName: string;
  departmentName: string;
  code: string;
  active: boolean;
}

export interface Program {
  id?: string;
  organizationId?: string;
  departmentId?: string;
  departmentName: string;
  programName: string;
  degree: string;
  durationYears: number;
  graduationYear: number;
  active?: boolean;
}

export interface AccessRequest {
  id: string;
  organizationId: string;
  campusId?: string;
  studentName: string;
  email: string;
  rollNumber: string;
  department: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
}

export interface Company {
  id: string;
  organizationId: string;
  companyName: string;
  industry: string;
  website: string;
  contactEmail: string;
  contactPhone: string;
  location: string;
  status: 'COLD' | 'WARM' | 'HARD' | 'DRIVE_COMPLETED';
  createdByName?: string;
  createdByRole?: string;
  createdAt?: string;
}

export interface Job {
  id: string;
  organizationId: string;
  companyId: string;
  companyName: string;
  jobTitle: string;
  jobDescription: string;
  location: string;
  ctcLpa: number;
  eligibleDepartments: string[];
  eligibleGraduationYears: number[];
  minCgpa: number;
  status: 'DRAFT' | 'OPEN' | 'FORWARDED' | 'CLOSED';
  applicationsCount?: number;
  createdByName?: string;
  createdAt?: string;
}

export interface PlacementDrive {
  id: string;
  organizationId: string;
  campusId?: string;
  companyId: string;
  companyName: string;
  jobId: string;
  jobTitle: string;
  driveDate: string;
  venue: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'DRIVE_COMPLETED' | 'CANCELLED';
  totalApplicants?: number;
  shortlistedCount?: number;
  selectedCount?: number;
  offersCount?: number;
  placedCount?: number;
  highestCtc?: number;
  averageCtc?: number;
  placedStudentIds?: string[];
  createdAt?: string;
}

export interface NotificationItem {
  id: string;
  organizationId: string;
  targetUserId?: string;
  targetRole?: string;
  title: string;
  message: string;
  category: 'SYSTEM' | 'PLACEMENT' | 'APPROVALS' | 'JOB_FORWARDED' | 'DRIVE_COMPLETED';
  read: boolean;
  createdAt: string;
}

export interface StudentImportRow {
  name: string;
  email: string;
  rollNumber: string;
  department: string;
  graduationYear: number;
}

export interface StudentImportPreview {
  totalRows: number;
  validRows: number;
  duplicateRows: number;
  invalidRows: number;
  errors: string[];
  validStudents: StudentImportRow[];
}

export interface DepartmentReportRow {
  departmentName: string;
  totalStudents: number;
  eligibleStudents: number;
  applicationsCount: number;
  selectedCount: number;
  placedStudents: number;
  yetToBePlacedStudents: number;
  placementPercentage: number;
}

export interface CompanyReportRow {
  companyName: string;
  jobsCount: number;
  drivesCount: number;
  applicationsCount: number;
  shortlistedCount: number;
  selectedCount: number;
  placedCount: number;
  highestCtc: number;
}

export interface AdminDashboardData {
  organizationId: string;
  totalStudents: number;
  totalManagers: number;
  totalMembers: number;
  totalDepartments: number;
  totalPrograms: number;
  totalCompanies: number;
  totalJobs: number;
  totalDrives: number;
  pendingAccessRequests: number;
  placedStudents: number;
  yetToBePlacedStudents: number;
  recentActivity: AuditLog[];
}

export interface DashboardSummary {
  organizationId: string;
  collegeName: string;
  totalStudents: number;
  activeUsers: number;
  totalDepartments: number;
  totalCompanies: number;
  totalJobs: number;
  totalDrives: number;
  totalApplications: number;
  placedStudents: number;
  unplacedStudents: number;
  recentActivity: AuditLog[];
}

export interface AuditLog {
  id: string;
  actorUserId: string;
  actorEmail: string;
  organizationId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  details: string;
  timestamp: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  profileCompletion: ProfileCompletionResult;
}

export interface Conversation {
  id: string;
  organizationId: string;
  conversationType: 'TEAM' | 'RECRUITER';
  managerUserId: string;
  memberUserId?: string;
  recruiterUserId?: string;
  participantName: string;
  participantEmail: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCountManager: number;
  unreadCountParticipant: number;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  organizationId: string;
  senderId: string;
  senderEmail: string;
  senderRole: string;
  recipientId: string;
  content: string;
  entityType?: 'JOB' | 'COMPANY' | 'DRIVE' | 'CANDIDATE';
  entityId?: string;
  entityTitle?: string;
  entitySubtext?: string;
  attachments?: string[];
  read: boolean;
  createdAt: string;
}

export interface SendMessageRequest {
  conversationId: string;
  recipientUserId?: string;
  content: string;
  entityType?: 'JOB' | 'COMPANY' | 'DRIVE' | 'CANDIDATE';
  entityId?: string;
  entityTitle?: string;
  entitySubtext?: string;
  attachments?: string[];
}

export interface CompanyImportRow {
  companyName: string;
  industry?: string;
  website?: string;
  contactEmail?: string;
  contactPhone?: string;
  location?: string;
  status?: string;
}

export interface CompanyImportResult {
  totalRows: number;
  validRows: number;
  duplicateRows: number;
  invalidRows: number;
  errors: string[];
  importedCompanies: Company[];
}

export interface ManagerDashboardSummary {
  organizationId: string;
  managerUserId: string;
  assignedMembersCount: number;
  companiesCount: number;
  activeJobsCount: number;
  applicantsCount: number;
  appliedCount: number;
  shortlistedCount: number;
  interviewCount: number;
  selectedCount: number;
  placedCount: number;
  upcomingDrivesCount: number;
  memberActivities: AuditLog[];
  recentConversations: Conversation[];
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: {
    code: string;
    message: string;
    fields?: string[];
  };
}

export interface JobApplication {
  id: string;
  jobId: string;
  studentId: string;
  userId?: string;
  organizationId: string;
  status: string;
  stage: string;
  jobTitle: string;
  companyName: string;
  studentName?: string;
  studentEmail?: string;
  rollNumber?: string;
  department?: string;
  cgpa?: number;
  email?: string;
  mobileNumber?: string;
  resumeLink?: string;
  atsScore?: number;
  appliedAt: string;
  updatedAt?: string;
}

export interface MemberDashboardDto {
  myCompaniesCount: number;
  myJobsCount: number;
  activeJobsCount: number;
  forwardedJobsCount: number;
  totalApplicationsCount: number;
  myJobs: Job[];
  myCompanies: Company[];
  recentApplications: JobApplication[];
}
