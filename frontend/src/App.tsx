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

// Admin Pages
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminProfilePage } from './pages/AdminProfilePage';
import { AdminEditProfilePage } from './pages/AdminEditProfilePage';
import { OrganizationProfilePage } from './pages/OrganizationProfilePage';
import { OrganizationEditPage } from './pages/OrganizationEditPage';
import { ManageUsersPage } from './pages/ManageUsersPage';

// Manager Pages
import { ManagerDashboard } from './pages/ManagerDashboard';
import { ManagerProfilePage } from './pages/ManagerProfilePage';
import { ManagerEditProfilePage } from './pages/ManagerEditProfilePage';
import { AssignedMembersPage } from './pages/AssignedMembersPage';

// Member Pages
import { MemberDashboard } from './pages/MemberDashboard';
import { MemberProfilePage } from './pages/MemberProfilePage';
import { MemberEditProfilePage } from './pages/MemberEditProfilePage';

// Recruiter Pages
import { RecruiterDashboard } from './pages/RecruiterDashboard';
import { RecruiterProfilePage } from './pages/RecruiterProfilePage';
import { RecruiterEditProfilePage } from './pages/RecruiterEditProfilePage';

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
            <Route path="/student/profile" element={<StudentProfilePage />} />
            <Route path="/student/profile/edit" element={<StudentEditProfilePage />} />
          </Route>

          {/* Org Admin Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ORG_ADMIN']} />}>
            <Route path="/org-admin/dashboard" element={<AdminDashboard />} />
            <Route path="/org-admin/profile" element={<AdminProfilePage />} />
            <Route path="/org-admin/profile/edit" element={<AdminEditProfilePage />} />
            <Route path="/org-admin/organization" element={<OrganizationProfilePage />} />
            <Route path="/org-admin/organization/edit" element={<OrganizationEditPage />} />
            <Route path="/org-admin/users" element={<ManageUsersPage />} />
          </Route>

          {/* Org Manager Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ORG_MANAGER']} />}>
            <Route path="/org-manager/dashboard" element={<ManagerDashboard />} />
            <Route path="/org-manager/profile" element={<ManagerProfilePage />} />
            <Route path="/org-manager/profile/edit" element={<ManagerEditProfilePage />} />
            <Route path="/org-manager/members" element={<AssignedMembersPage />} />
          </Route>

          {/* Org Member Routes */}
          <Route element={<ProtectedRoute allowedRoles={['ORG_MEMBER']} />}>
            <Route path="/org-member/dashboard" element={<MemberDashboard />} />
            <Route path="/org-member/profile" element={<MemberProfilePage />} />
            <Route path="/org-member/profile/edit" element={<MemberEditProfilePage />} />
          </Route>

          {/* Recruiter Routes */}
          <Route element={<ProtectedRoute allowedRoles={['RECRUITER']} />}>
            <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
            <Route path="/recruiter/profile" element={<RecruiterProfilePage />} />
            <Route path="/recruiter/profile/edit" element={<RecruiterEditProfilePage />} />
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
