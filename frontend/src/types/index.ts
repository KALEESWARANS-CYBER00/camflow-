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
  fullName?: string;
  department?: string;
  graduationYear?: number;
  email?: string;
  mobileNumber?: string;
  ugCgpa?: number;
  cgpa?: number;
  activeBacklogs?: number;
  sslcPercentage?: number;
  hscPercentage?: number;
  academicDetails?: any;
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

export interface Job {
  id: string;
  organizationId?: string;
  companyId?: string;
  companyName?: string;
  jobTitle?: string;
  title?: string;
  jobDescription?: string;
  description?: string;
  location?: string;
  ctcLpa?: number;
  ctc?: number;
  deadline?: string;
  eligibleDepartments?: string[];
  eligibleGraduationYears?: number[];
  minCgpa?: number;
  eligibilityCriteria?: any;
  hiringRounds?: any[];
  status?: string;
  applicationsCount?: number;
  createdByName?: string;
  createdAt?: string;
}

export interface PlacementDrive {
  id: string;
  organizationId?: string;
  campusId?: string;
  companyId?: string;
  companyName?: string;
  jobId?: string;
  jobTitle?: string;
  driveDate?: string;
  startTime?: string;
  endTime?: string;
  venue?: string;
  status?: string;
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


export interface StudentDashboardData {
  profile?: StudentProfile;
  profileCompletion?: ProfileCompletionResult;
  recommendedJobs?: Job[];
  recentApplications?: JobApplication[];
  notifications?: NotificationItem[];
  savedJobs?: Job[];
  [key: string]: any;
}

export interface EligibilityResult {
  eligible: boolean;
  message?: string;
  reasons?: string[];
  missingCriteria?: string[];
  [key: string]: any;
}

export interface PlacementStatusData {
  status?: string;
  applications?: JobApplication[];
  totalApplications?: number;
  shortlistedCount?: number;
  selectedCount?: number;
  placed?: boolean;
  [key: string]: any;
}
