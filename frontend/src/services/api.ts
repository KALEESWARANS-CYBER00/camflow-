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
  ProfileCompletionResult,
  AuditLog,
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

export default api;
