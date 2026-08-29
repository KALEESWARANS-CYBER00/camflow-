import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  User,
  Building2,
  Users,
  GraduationCap,
  Briefcase,
  Layers,
  FileCheck,
  UserPlus,
  FileSpreadsheet,
  Building,
  BriefcaseBusiness,
  CalendarCheck,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const role = user.role;

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Menu Navigation</div>

      {role === 'STUDENT' && (
        <>
          <div className="sidebar-section-header">OVERVIEW</div>
          <NavLink to="/student/dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <div className="sidebar-section-header">OPPORTUNITIES</div>
          <NavLink to="/student/jobs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BriefcaseBusiness size={18} />
            Jobs
          </NavLink>
          <NavLink to="/student/recommended-jobs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Briefcase size={18} />
            Recommended Jobs
          </NavLink>
          <NavLink to="/student/saved-jobs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Layers size={18} />
            Saved Jobs
          </NavLink>

          <div className="sidebar-section-header">APPLICATIONS</div>
          <NavLink to="/student/applications" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FileCheck size={18} />
            My Applications
          </NavLink>

          <div className="sidebar-section-header">PLACEMENT</div>
          <NavLink to="/student/drives" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <CalendarCheck size={18} />
            Placement Drives
          </NavLink>
          <NavLink to="/student/placement-status" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <ShieldCheck size={18} />
            Placement Status
          </NavLink>

          <div className="sidebar-section-header">PROFILE</div>
          <NavLink to="/student/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <User size={18} />
            My Profile
          </NavLink>
          <NavLink to="/student/profile/edit" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <GraduationCap size={18} />
            Academic Details
          </NavLink>
          <NavLink to="/student/skills" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BarChart3 size={18} />
            Skills
          </NavLink>
          <NavLink to="/student/resume" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FileSpreadsheet size={18} />
            Resume & Portfolio
          </NavLink>
        </>
      )}

      {role === 'ORG_ADMIN' && (
        <>
          <div className="sidebar-section-header">CORE MANAGEMENT</div>
          <NavLink to="/org-admin/dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Admin Dashboard
          </NavLink>
          <NavLink to="/org-admin/organization" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Building2 size={18} />
            Organization & Campus
          </NavLink>
          <NavLink to="/org-admin/departments" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Layers size={18} />
            Departments & Programs
          </NavLink>
          <NavLink to="/org-admin/users" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Users size={18} />
            Users & Roles
          </NavLink>

          <div className="sidebar-section-header">STUDENT ONBOARDING</div>
          <NavLink to="/org-admin/access-requests" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <UserPlus size={18} />
            Access Requests
          </NavLink>
          <NavLink to="/org-admin/student-import" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FileSpreadsheet size={18} />
            Student Import (Excel)
          </NavLink>

          <div className="sidebar-section-header">PLACEMENT WORKFLOW</div>
          <NavLink to="/org-admin/companies" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Building size={18} />
            Companies Management
          </NavLink>
          <NavLink to="/org-admin/jobs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BriefcaseBusiness size={18} />
            Jobs & Forwarding
          </NavLink>
          <NavLink to="/org-admin/drives" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <CalendarCheck size={18} />
            Placement Drives
          </NavLink>
          <NavLink to="/org-admin/reports" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BarChart3 size={18} />
            Placement Reports
          </NavLink>
          <NavLink to="/org-admin/audit-logs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <ShieldCheck size={18} />
            Audit Logs
          </NavLink>

          <div className="sidebar-section-header">ACCOUNT</div>
          <NavLink to="/org-admin/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <User size={18} />
            Admin Account
          </NavLink>
        </>
      )}

      {role === 'ORG_MANAGER' && (
        <>
          <div className="sidebar-section-header">OVERVIEW</div>
          <NavLink to="/org-manager/dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Overview
          </NavLink>

          <div className="sidebar-section-header">PLACEMENT</div>
          <NavLink to="/org-manager/companies" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Building size={18} />
            Companies
          </NavLink>
          <NavLink to="/org-manager/jobs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BriefcaseBusiness size={18} />
            Jobs
          </NavLink>
          <NavLink to="/org-manager/drives" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <CalendarCheck size={18} />
            Drives
          </NavLink>
          <NavLink to="/org-manager/applications" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FileCheck size={18} />
            Applications
          </NavLink>

          <div className="sidebar-section-header">TEAM</div>
          <NavLink to="/org-manager/members" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Users size={18} />
            Members
          </NavLink>
          <NavLink to="/org-manager/member-activity" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <ShieldCheck size={18} />
            Member Activity
          </NavLink>
          <NavLink to="/org-manager/conversations" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Briefcase size={18} />
            Conversations
          </NavLink>

          <div className="sidebar-section-header">REPORTS</div>
          <NavLink to="/org-manager/reports" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BarChart3 size={18} />
            Placement Reports
          </NavLink>

          <div className="sidebar-section-header">PROFILE</div>
          <NavLink to="/org-manager/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <User size={18} />
            My Profile
          </NavLink>
        </>
      )}

      {role === 'ORG_MEMBER' && (
        <>
          <div className="sidebar-section-header">OVERVIEW</div>
          <NavLink to="/org-member/dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <div className="sidebar-section-header">PLACEMENT</div>
          <NavLink to="/org-member/companies" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Building size={18} />
            Companies
          </NavLink>
          <NavLink to="/org-member/jobs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BriefcaseBusiness size={18} />
            Jobs
          </NavLink>
          <NavLink to="/org-member/applications" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FileCheck size={18} />
            Applications
          </NavLink>
          <NavLink to="/org-member/drives" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <CalendarCheck size={18} />
            Placement Drives
          </NavLink>

          <div className="sidebar-section-header">STUDENTS</div>
          <NavLink to="/org-member/students" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <GraduationCap size={18} />
            Students
          </NavLink>

          <div className="sidebar-section-header">COMMUNICATION</div>
          <NavLink to="/org-member/conversations" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <Users size={18} />
            Conversations
          </NavLink>

          <div className="sidebar-section-header">REPORTS & ACTIVITY</div>
          <NavLink to="/org-member/reports" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BarChart3 size={18} />
            Reports
          </NavLink>
          <NavLink to="/org-member/activity" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <ShieldCheck size={18} />
            Activity Log
          </NavLink>

          <div className="sidebar-section-header">PROFILE</div>
          <NavLink to="/org-member/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <User size={18} />
            My Profile
          </NavLink>
        </>
      )}


      {role === 'RECRUITER' && (
        <>
          <div className="sidebar-section-header">OVERVIEW</div>
          <NavLink to="/recruiter/dashboard" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <div className="sidebar-section-header">RECRUITMENT</div>
          <NavLink to="/recruiter/jobs" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BriefcaseBusiness size={18} />
            Jobs
          </NavLink>
          <NavLink to="/recruiter/applications" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <FileCheck size={18} />
            Applications
          </NavLink>
          <NavLink to="/recruiter/candidates" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <GraduationCap size={18} />
            Candidates
          </NavLink>
          <NavLink to="/recruiter/drives" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <CalendarCheck size={18} />
            Placement Drives
          </NavLink>

          <div className="sidebar-section-header">REPORTS & ANALYTICS</div>
          <NavLink to="/recruiter/reports" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <BarChart3 size={18} />
            Reports
          </NavLink>

          <div className="sidebar-section-header">PROFILE</div>
          <NavLink to="/recruiter/profile" className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}>
            <User size={18} />
            Recruiter Profile
          </NavLink>
        </>
      )}
    </aside>
  );
};
