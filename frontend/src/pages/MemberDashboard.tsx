import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileApi, studentApi, companyApi } from '../services/api';
import { MemberProfile, Job, Company } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { Users, ShieldCheck, Briefcase, Building, FileCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MemberDashboard: React.FC = () => {
  const [profile, setProfile] = useState<MemberProfile | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    Promise.all([
      profileApi.getProfile(),
      studentApi.getJobs(),
      companyApi.getCompanies()
    ]).then(([profRes, jobsRes, compRes]) => {
      if (profRes.success && profRes.data) setProfile(profRes.data.profile);
      if (jobsRes.success && jobsRes.data) setJobs(jobsRes.data);
      if (compRes.success && compRes.data) setCompanies(compRes.data);
    }).finally(() => setLoading(false));
  }, []);


  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
          Member Operations Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Placement Operations, Partner Companies & Job Application Lifecycle
        </p>
      </div>

      <ProfileCompletionCard editLink="/org-member/profile/edit" />

      {/* Metrics Row */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(232, 93, 4, 0.15)', borderRadius: '12px', color: 'var(--camflow-autumn)' }}>
            <Briefcase size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Active Jobs</span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>{jobs.length}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(250, 163, 7, 0.15)', borderRadius: '12px', color: 'var(--camflow-ember)' }}>
            <Building size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Partner Companies</span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>{companies.length}</h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(157, 2, 8, 0.15)', borderRadius: '12px', color: 'var(--camflow-oxblood)' }}>
            <FileCheck size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Assigned Manager</span>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>
              {profile?.assignedManagerId ? `Manager ID: ${profile.assignedManagerId}` : 'Org Manager'}
            </h3>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '12px', color: '#10B981' }}>
            <ShieldCheck size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Multi-Tenant Status</span>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#10B981' }}>Active & Scoped</h3>
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--camflow-ink)', marginBottom: '1rem' }}>
        Quick Management Actions
      </h2>

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <Link to="/org-member/jobs" className="card" style={{ textDecoration: 'none', transition: 'all 0.2s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--camflow-ink)' }}>Jobs Management</span>
            <ArrowRight size={18} style={{ color: 'var(--camflow-autumn)' }} />
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Post new placement opportunities, update job criteria, and forward jobs for manager approval.
          </p>
        </Link>

        <Link to="/org-member/companies" className="card" style={{ textDecoration: 'none', transition: 'all 0.2s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--camflow-ink)' }}>Companies Portal</span>
            <ArrowRight size={18} style={{ color: 'var(--camflow-autumn)' }} />
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Onboard recruiting partners, update contact information, and track drive engagement statuses.
          </p>
        </Link>

        <Link to="/org-member/applications" className="card" style={{ textDecoration: 'none', transition: 'all 0.2s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--camflow-ink)' }}>Student Applications</span>
            <ArrowRight size={18} style={{ color: 'var(--camflow-autumn)' }} />
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Review candidate applications, track ATS score rankings, and manage hiring pipeline rounds.
          </p>
        </Link>
      </div>
    </div>
  );
};

