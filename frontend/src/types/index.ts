export type UserRole = 'STUDENT' | 'ORG_ADMIN' | 'ORG_MANAGER' | 'ORG_MEMBER' | 'RECRUITER';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  campusId?: string;
  profileId?: string;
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
