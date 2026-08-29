import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  User, 
  UserCheck, 
  Building, 
  Users, 
  Settings, 
  Briefcase 
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <aside className="sidebar">
      {user.role === 'STUDENT' && (
        <>
          <NavLink to="/student/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>
          <NavLink to="/student/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <User size={18} />
            My Profile
          </NavLink>
          <NavLink to="/student/profile/edit" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <UserCheck size={18} />
            Edit Profile
          </NavLink>
        </>
      )}

      {user.role === 'ORG_ADMIN' && (
        <>
          <NavLink to="/org-admin/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Admin Dashboard
          </NavLink>
          <NavLink to="/org-admin/organization" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Building size={18} />
            Organization Profile
          </NavLink>
          <NavLink to="/org-admin/users" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Users size={18} />
            Manage Users & Roles
          </NavLink>
          <NavLink to="/org-admin/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <User size={18} />
            Admin Profile
          </NavLink>
          <NavLink to="/org-admin/profile/edit" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <UserCheck size={18} />
            Edit Profile
          </NavLink>
        </>
      )}

      {user.role === 'ORG_MANAGER' && (
        <>
          <NavLink to="/org-manager/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Manager Dashboard
          </NavLink>
          <NavLink to="/org-manager/members" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Users size={18} />
            Assigned Team Members
          </NavLink>
          <NavLink to="/org-manager/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <User size={18} />
            Manager Profile
          </NavLink>
          <NavLink to="/org-manager/profile/edit" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <UserCheck size={18} />
            Edit Profile
          </NavLink>
        </>
      )}

      {user.role === 'ORG_MEMBER' && (
        <>
          <NavLink to="/org-member/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Member Dashboard
          </NavLink>
          <NavLink to="/org-member/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <User size={18} />
            Member Profile
          </NavLink>
          <NavLink to="/org-member/profile/edit" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <UserCheck size={18} />
            Edit Profile
          </NavLink>
        </>
      )}

      {user.role === 'RECRUITER' && (
        <>
          <NavLink to="/recruiter/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Recruiter Dashboard
          </NavLink>
          <NavLink to="/recruiter/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Briefcase size={18} />
            Recruiter Profile
          </NavLink>
          <NavLink to="/recruiter/profile/edit" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <UserCheck size={18} />
            Edit Profile
          </NavLink>
        </>
      )}
    </aside>
  );
};
