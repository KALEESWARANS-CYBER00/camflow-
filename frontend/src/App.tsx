import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ProtectedRoute } from './components/ProtectedRoute';

// Public Pages
import { LoginPage } from './pages/LoginPage';
import { StudentRegisterPage } from './pages/StudentRegisterPage';
import { RecruiterRegisterPage } from './pages/RecruiterRegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';

// Student Pages
import { StudentDashboard } from './pages/StudentDashboard';
import { StudentProfilePage } from './pages/StudentProfilePage';
import { StudentEditProfilePage } from './pages/StudentEditProfilePage';
import { StudentJobsPage } from './pages/StudentJobsPage';
import { StudentApplicationsPage } from './pages/StudentApplicationsPage';
import { StudentRecommendedJobsPage } from './pages/StudentRecommendedJobsPage';
import { StudentSavedJobsPage } from './pages/StudentSavedJobsPage';
import { StudentDrivesPage } from './pages/StudentDrivesPage';
import { StudentPlacementStatusPage } from './pages/StudentPlacementStatusPage';
import { StudentSkillsPage } from './pages/StudentSkillsPage';
import { StudentResumePage } from './pages/StudentResumePage';
import { StudentNotificationsPage } from './pages/StudentNotificationsPage';

// Admin Pages
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminProfilePage } from './pages/AdminProfilePage';
import { AdminEditProfilePage } from './pages/AdminEditProfilePage';
import { OrganizationProfilePage } from './pages/OrganizationProfilePage';
import { OrganizationEditPage } from './pages/OrganizationEditPage';
import { ManageUsersPage } from './pages/ManageUsersPage';
import { DepartmentManagementPage } from './pages/DepartmentManagementPage';
import { StudentAccessRequestsPage } from './pages/StudentAccessRequestsPage';
import { StudentImportPage } from './pages/StudentImportPage';
import { CompanyManagementPage } from './pages/CompanyManagementPage';
import { JobManagementPage } from './pages/JobManagementPage';
import { PlacementDrivePage } from './pages/PlacementDrivePage';
import { AdminReportsPage } from './pages/AdminReportsPage';
import { AuditLogPage } from './pages/AuditLogPage';

// Manager Pages
import { ManagerDashboard } from './pages/ManagerDashboard';
import { ManagerProfilePage } from './pages/ManagerProfilePage';
import { ManagerEditProfilePage } from './pages/ManagerEditProfilePage';
import { AssignedMembersPage } from './pages/AssignedMembersPage';
import { ManagerCompanyPage } from './pages/ManagerCompanyPage';
import { ManagerJobsPage } from './pages/ManagerJobsPage';
import { ManagerConversationsPage } from './pages/ManagerConversationsPage';
import { MemberActivityPage } from './pages/MemberActivityPage';
import { ManagerReportsPage } from './pages/ManagerReportsPage';

// Member Pages
import { MemberDashboard } from './pages/MemberDashboard';
import { MemberProfilePage } from './pages/MemberProfilePage';
import { MemberEditProfilePage } from './pages/MemberEditProfilePage';
import { MemberJobsPage } from './pages/MemberJobsPage';
import { MemberApplicationsPage } from './pages/MemberApplicationsPage';
import { MemberCompaniesPage } from './pages/MemberCompaniesPage';
import { MemberDrivesPage } from './pages/MemberDrivesPage';
import { MemberStudentsPage } from './pages/MemberStudentsPage';
import { MemberNotificationsPage } from './pages/MemberNotificationsPage';
import { MemberReportsPage } from './pages/MemberReportsPage';
import { MemberConversationsPage } from './pages/MemberConversationsPage';


// Recruiter Pages
import { RecruiterDashboard } from './pages/RecruiterDashboard';
import { RecruiterProfilePage } from './pages/RecruiterProfilePage';
import { RecruiterEditProfilePage } from './pages/RecruiterEditProfilePage';
import { RecruiterJobsPage } from './pages/RecruiterJobsPage';
import { RecruiterJobDetailsPage } from './pages/RecruiterJobDetailsPage';
import { RecruiterApplicationsPage } from './pages/RecruiterApplicationsPage';
import { RecruiterApplicationDetailsPage } from './pages/RecruiterApplicationDetailsPage';
import { RecruiterCandidatesPage } from './pages/RecruiterCandidatesPage';
import { RecruiterCandidateDetailsPage } from './pages/RecruiterCandidateDetailsPage';
import { RecruiterDrivesPage } from './pages/RecruiterDrivesPage';
import { RecruiterReportsPage } from './pages/RecruiterReportsPage';

const RootRedirect: React.FC = () => {
  const { user, getDashboardRoute } = useAuth();
  if (user) {
    return <Navigate to={getDashboardRoute()} replace />;
  }
  return <Navigate to="/login" replace />;
};

const AppLayout: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        {user && <Sidebar />}
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register/student" element={<StudentRegisterPage />} />
          <Route path="/register/recruiter" element={<RecruiterRegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Student Routes */}
          <Route element={<ProtectedRoute allowedRoles={['STUDENT']} />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/jobs" element={<StudentJobsPage />} />
            <Route path="/student/applications" element={<StudentApplicationsPage />} />
            <Route path="/student/profile" element={<StudentProfilePage />} />
            <Route path="/student/profile/edit" element={<StudentEditProfilePage />} />
            <Route path="/student/recommended-jobs" element={<StudentRecommendedJobsPage />} />
            <Route path="/student/saved-jobs" element={<StudentSavedJobsPage />} />
            <Route path="/student/drives" element={<StudentDrivesPage />} />
            <Route path="/student/placement-status" element={<StudentPlacementStatusPage />} />
            <Route path="/student/skills" element={<StudentSkillsPage />} />
            <Route path="/student/profile/skills" element={<StudentSkillsPage />} />
            <Route path="/student/resume" element={<StudentResumePage />} />
            <Route path="/student/profile/resume" element={<StudentResumePage />} />
            <Route path="/student/notifications" element={<StudentNotificationsPage />} />
          </Route>


          {/* Org Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ORG_ADMIN']} />}>
            <Route path="/org-admin/dashboard" element={<AdminDashboard />} />
            <Route path="/org-admin/profile" element={<AdminProfilePage />} />
            <Route path="/org-admin/profile/edit" element={<AdminEditProfilePage />} />
            <Route path="/org-admin/organization" element={<OrganizationProfilePage />} />
            <Route path="/org-admin/organization/edit" element={<OrganizationEditPage />} />
            <Route path="/org-admin/users" element={<ManageUsersPage />} />
            <Route path="/org-admin/departments" element={<DepartmentManagementPage />} />
            <Route path="/org-admin/access-requests" element={<StudentAccessRequestsPage />} />
            <Route path="/org-admin/student-import" element={<StudentImportPage />} />
            <Route path="/org-admin/companies" element={<CompanyManagementPage />} />
            <Route path="/org-admin/jobs" element={<JobManagementPage />} />
            <Route path="/org-admin/drives" element={<PlacementDrivePage />} />
            <Route path="/org-admin/reports" element={<AdminReportsPage />} />
            <Route path="/org-admin/audit-logs" element={<AuditLogPage />} />
          </Route>

          {/* Org Manager Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ORG_MANAGER']} />}>
            <Route path="/org-manager/dashboard" element={<ManagerDashboard />} />
            <Route path="/org-manager/companies" element={<ManagerCompanyPage />} />
            <Route path="/org-manager/jobs" element={<ManagerJobsPage />} />
            <Route path="/org-manager/drives" element={<PlacementDrivePage />} />
            <Route path="/org-manager/applications" element={<ManagerJobsPage />} />
            <Route path="/org-manager/members" element={<AssignedMembersPage />} />
            <Route path="/org-manager/member-activity" element={<MemberActivityPage />} />
            <Route path="/org-manager/conversations" element={<ManagerConversationsPage />} />
            <Route path="/org-manager/recruiter-conversations" element={<ManagerConversationsPage />} />
            <Route path="/org-manager/reports" element={<ManagerReportsPage />} />
            <Route path="/org-manager/profile" element={<ManagerProfilePage />} />
            <Route path="/org-manager/profile/edit" element={<ManagerEditProfilePage />} />
          </Route>

          {/* Org Member Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ORG_MEMBER']} />}>
            <Route path="/org-member/dashboard"                     element={<MemberDashboard />} />
            <Route path="/org-member/profile"                       element={<MemberProfilePage />} />
            <Route path="/org-member/profile/edit"                  element={<MemberEditProfilePage />} />
            <Route path="/org-member/companies"                     element={<MemberCompaniesPage />} />
            <Route path="/org-member/companies/:companyId"          element={<MemberCompaniesPage />} />
            <Route path="/org-member/jobs"                          element={<MemberJobsPage />} />
            <Route path="/org-member/jobs/create"                   element={<MemberJobsPage />} />
            <Route path="/org-member/jobs/:jobId"                   element={<MemberJobsPage />} />
            <Route path="/org-member/jobs/:jobId/edit"              element={<MemberJobsPage />} />
            <Route path="/org-member/applications"                  element={<MemberApplicationsPage />} />
            <Route path="/org-member/applications/:applicationId"   element={<MemberApplicationsPage />} />
            <Route path="/org-member/drives"                        element={<MemberDrivesPage />} />
            <Route path="/org-member/drives/:driveId"               element={<MemberDrivesPage />} />
            <Route path="/org-member/students"                      element={<MemberStudentsPage />} />
            <Route path="/org-member/students/:studentId"           element={<MemberStudentsPage />} />
            <Route path="/org-member/conversations"                 element={<MemberConversationsPage />} />
            <Route path="/org-member/conversations/:conversationId" element={<MemberConversationsPage />} />
            <Route path="/org-member/notifications"                 element={<MemberNotificationsPage />} />
            <Route path="/org-member/reports"                       element={<MemberReportsPage />} />
            <Route path="/org-member/activity"                      element={<MemberActivityPage />} />
          </Route>


          {/* Recruiter Routes */}
          <Route element={<ProtectedRoute allowedRoles={['RECRUITER']} />}>
            <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
            <Route path="/recruiter/profile" element={<RecruiterProfilePage />} />
            <Route path="/recruiter/profile/edit" element={<RecruiterEditProfilePage />} />
            <Route path="/recruiter/jobs" element={<RecruiterJobsPage />} />
            <Route path="/recruiter/jobs/:jobId" element={<RecruiterJobDetailsPage />} />
            <Route path="/recruiter/applications" element={<RecruiterApplicationsPage />} />
            <Route path="/recruiter/applications/:applicationId" element={<RecruiterApplicationDetailsPage />} />
            <Route path="/recruiter/candidates" element={<RecruiterCandidatesPage />} />
            <Route path="/recruiter/candidates/:studentId" element={<RecruiterCandidateDetailsPage />} />
            <Route path="/recruiter/drives" element={<RecruiterDrivesPage />} />
            <Route path="/recruiter/reports" element={<RecruiterReportsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
