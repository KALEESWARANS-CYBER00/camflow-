import axios from 'axios';
import {
  ApiResponse,
  AuthResponse,
  User,
  StudentProfile,
  AdminProfile,
  ManagerProfile,
  MemberProfile,
  RecruiterProfile,
  Organization,
  Department,
  DashboardSummary,
  ProfileCompletionResult,
  AuditLog,
  AdminDashboardData,
  Program,
  AccessRequest,
  StudentImportRow,
  StudentImportPreview,
  Company,
  Job,
  PlacementDrive,
  DepartmentReportRow,
  CompanyReportRow,
  NotificationItem,
} from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('camflow_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  login: async (data: any) => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return res.data;
  },
  register: async (data: any) => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return res.data;
  },
  registerStudent: async (data: any) => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/register/student', data);
    return res.data;
  },
  registerRecruiter: async (data: any) => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/register/recruiter', data);
    return res.data;
  },
  logout: async () => {
    const res = await api.post<ApiResponse<string>>('/auth/logout');
    localStorage.removeItem('camflow_token');
    return res.data;
  },
  getMe: async () => {
    const res = await api.get<ApiResponse<any>>('/auth/me');
    return res.data;
  },
  forgotPassword: async (email: string) => {
    const res = await api.post<ApiResponse<string>>('/auth/forgot-password', { email });
    return res.data;
  },
  resetPassword: async (data: any) => {
    const res = await api.post<ApiResponse<string>>('/auth/reset-password', data);
    return res.data;
  },
};

export const profileApi = {
  getProfile: async () => {
    const res = await api.get<ApiResponse<{ role: string; profile: any; completion: ProfileCompletionResult }>>('/profile');
    return res.data;
  },
  getCompletion: async () => {
    const res = await api.get<ApiResponse<ProfileCompletionResult>>('/profile/completion');
    return res.data;
  },
  updateStudent: async (profile: StudentProfile) => {
    const res = await api.put<ApiResponse<any>>('/profile/student', profile);
    return res.data;
  },
  updateAdmin: async (profile: AdminProfile) => {
    const res = await api.put<ApiResponse<any>>('/profile/admin', profile);
    return res.data;
  },
  updateManager: async (profile: ManagerProfile) => {
    const res = await api.put<ApiResponse<any>>('/profile/manager', profile);
    return res.data;
  },
  updateMember: async (profile: MemberProfile) => {
    const res = await api.put<ApiResponse<any>>('/profile/member', profile);
    return res.data;
  },
  updateRecruiter: async (profile: RecruiterProfile) => {
    const res = await api.put<ApiResponse<any>>('/profile/recruiter', profile);
    return res.data;
  },
};

export const orgApi = {
  createOrg: async (org: Partial<Organization>) => {
    const res = await api.post<ApiResponse<Organization>>('/organizations', org);
    return res.data;
  },
  getOrg: async (id: string) => {
    const res = await api.get<ApiResponse<Organization>>(`/organizations/${id}`);
    return res.data;
  },
  updateOrg: async (id: string, org: Partial<Organization>) => {
    const res = await api.put<ApiResponse<Organization>>(`/organizations/${id}`, org);
    return res.data;
  },
  getPublicOrgs: async () => {
    const res = await api.get<ApiResponse<Organization[]>>('/organizations/public/all');
    return res.data;
  },
};

export const departmentApi = {
  getActiveDepartments: async (orgId: string) => {
    const res = await api.get<ApiResponse<Department[]>>(`/organizations/${orgId}/departments`);
    return res.data;
  },
  getAllDepartments: async (orgId: string) => {
    const res = await api.get<ApiResponse<Department[]>>(`/organizations/${orgId}/departments/all`);
    return res.data;
  },
  createDepartment: async (orgId: string, department: Partial<Department>) => {
    const res = await api.post<ApiResponse<Department>>(`/organizations/${orgId}/departments`, department);
    return res.data;
  },
  updateDepartment: async (orgId: string, deptId: string, department: Partial<Department>) => {
    const res = await api.put<ApiResponse<Department>>(`/organizations/${orgId}/departments/${deptId}`, department);
    return res.data;
  },
  toggleStatus: async (orgId: string, deptId: string) => {
    const res = await api.put<ApiResponse<string>>(`/organizations/${orgId}/departments/${deptId}/toggle-active`);
    return res.data;
  },
};

export const dashboardApi = {
  getSummary: async () => {
    const res = await api.get<ApiResponse<DashboardSummary>>('/dashboard/summary');
    return res.data;
  },
};

export const userApi = {
  getUsersByOrg: async (orgId: string) => {
    const res = await api.get<ApiResponse<User[]>>(`/users/organization/${orgId}`);
    return res.data;
  },
  getUser: async (id: string) => {
    const res = await api.get<ApiResponse<User>>(`/users/${id}`);
    return res.data;
  },
  createManager: async (data: any) => {
    const res = await api.post<ApiResponse<User>>('/users/create-manager', data);
    return res.data;
  },
  createMember: async (data: any) => {
    const res = await api.post<ApiResponse<User>>('/users/create-member', data);
    return res.data;
  },
  assignRole: async (userId: string, role: string) => {
    const res = await api.put<ApiResponse<User>>(`/users/${userId}/assign-role`, { role });
    return res.data;
  },
  assignManager: async (memberUserId: string, managerUserId: string) => {
    const res = await api.put<ApiResponse<MemberProfile>>(`/users/${memberUserId}/assign-manager`, { managerUserId });
    return res.data;
  },
};

export const auditApi = {
  getOrgAuditLogs: async (orgId: string) => {
    const res = await api.get<ApiResponse<AuditLog[]>>(`/audit-logs/organization/${orgId}`);
    return res.data;
  },
  getMyLogs: async () => {
    const res = await api.get<ApiResponse<AuditLog[]>>('/audit-logs/my-logs');
    return res.data;
  },
};

export const orgAdminApi = {
  getDashboard: async () => {
    const res = await api.get<ApiResponse<AdminDashboardData>>('/org-admin/dashboard');
    return res.data;
  },
  getPrograms: async () => {
    const res = await api.get<ApiResponse<Program[]>>('/org-admin/programs');
    return res.data;
  },
  createProgram: async (program: Partial<Program>) => {
    const res = await api.post<ApiResponse<Program>>('/org-admin/programs', program);
    return res.data;
  },
  getAccessRequests: async () => {
    const res = await api.get<ApiResponse<AccessRequest[]>>('/org-admin/access-requests');
    return res.data;
  },
  approveAccessRequest: async (id: string) => {
    const res = await api.post<ApiResponse<AccessRequest>>(`/org-admin/access-requests/${id}/approve`);
    return res.data;
  },
  rejectAccessRequest: async (id: string) => {
    const res = await api.post<ApiResponse<AccessRequest>>(`/org-admin/access-requests/${id}/reject`);
    return res.data;
  },
  previewStudentImport: async (rows: StudentImportRow[]) => {
    const res = await api.post<ApiResponse<StudentImportPreview>>('/org-admin/students/import/preview', rows);
    return res.data;
  },
  commitStudentImport: async (rows: StudentImportRow[]) => {
    const res = await api.post<ApiResponse<number>>('/org-admin/students/import/commit', rows);
    return res.data;
  },
  getCompanies: async () => {
    const res = await api.get<ApiResponse<Company[]>>('/org-admin/companies');
    return res.data;
  },
  createCompany: async (company: Partial<Company>) => {
    const res = await api.post<ApiResponse<Company>>('/org-admin/companies', company);
    return res.data;
  },
  updateCompany: async (id: string, company: Partial<Company>) => {
    const res = await api.put<ApiResponse<Company>>(`/org-admin/companies/${id}`, company);
    return res.data;
  },
  getJobs: async () => {
    const res = await api.get<ApiResponse<Job[]>>('/org-admin/jobs');
    return res.data;
  },
  createJob: async (job: Partial<Job>) => {
    const res = await api.post<ApiResponse<Job>>('/org-admin/jobs', job);
    return res.data;
  },
  forwardJob: async (id: string) => {
    const res = await api.post<ApiResponse<Job>>(`/org-admin/jobs/${id}/forward`);
    return res.data;
  },
  getDrives: async () => {
    const res = await api.get<ApiResponse<PlacementDrive[]>>('/org-admin/drives');
    return res.data;
  },
  createDrive: async (drive: Partial<PlacementDrive>) => {
    const res = await api.post<ApiResponse<PlacementDrive>>('/org-admin/drives', drive);
    return res.data;
  },
  updateDriveStatus: async (id: string, status: string, stats?: Partial<PlacementDrive>) => {
    const res = await api.put<ApiResponse<PlacementDrive>>(`/org-admin/drives/${id}/status?status=${status}`, stats || {});
    return res.data;
  },
  getDepartmentReport: async () => {
    const res = await api.get<ApiResponse<DepartmentReportRow[]>>('/org-admin/reports/department');
    return res.data;
  },
  getCompanyReport: async () => {
    const res = await api.get<ApiResponse<CompanyReportRow[]>>('/org-admin/reports/company');
    return res.data;
  },
  getNotifications: async () => {
    const res = await api.get<ApiResponse<NotificationItem[]>>('/org-admin/notifications');
    return res.data;
  },
  markNotificationRead: async (id: string) => {
    const res = await api.put<ApiResponse<string>>(`/org-admin/notifications/${id}/read`);
    return res.data;
  },
};

export const chatApi = {
  getTeamConversations: async () => {
    const res = await api.get<ApiResponse<import('../types').Conversation[]>>('/v1/conversations/team');
    return res.data;
  },
  getRecruiterConversations: async () => {
    const res = await api.get<ApiResponse<import('../types').Conversation[]>>('/v1/conversations/recruiter');
    return res.data;
  },
  startTeamConversation: async (memberUserId: string) => {
    const res = await api.post<ApiResponse<import('../types').Conversation>>(`/v1/conversations/team/start/${memberUserId}`);
    return res.data;
  },
  getMessages: async (conversationId: string) => {
    const res = await api.get<ApiResponse<import('../types').ChatMessage[]>>(`/v1/conversations/${conversationId}/messages`);
    return res.data;
  },
  sendMessage: async (data: import('../types').SendMessageRequest) => {
    const res = await api.post<ApiResponse<import('../types').ChatMessage>>('/v1/conversations/message', data);
    return res.data;
  },
  markAsRead: async (conversationId: string) => {
    const res = await api.put<ApiResponse<void>>(`/v1/conversations/${conversationId}/read`);
    return res.data;
  },
};

export const companyApi = {
  getCompanies: async () => {
    const res = await api.get<ApiResponse<Company[]>>('/v1/companies');
    return res.data;
  },
  createCompany: async (company: Partial<Company>) => {
    const res = await api.post<ApiResponse<Company>>('/v1/companies', company);
    return res.data;
  },
  updateCompany: async (id: string, company: Partial<Company>) => {
    const res = await api.put<ApiResponse<Company>>(`/v1/companies/${id}`, company);
    return res.data;
  },
  importCompanies: async (rows: import('../types').CompanyImportRow[]) => {
    const res = await api.post<ApiResponse<import('../types').CompanyImportResult>>('/v1/companies/import', rows);
    return res.data;
  },
};

export const managerDashboardApi = {
  getSummary: async () => {
    const res = await api.get<ApiResponse<import('../types').ManagerDashboardSummary>>('/dashboard/manager-summary');
    return res.data;
  },
};

export default api;
