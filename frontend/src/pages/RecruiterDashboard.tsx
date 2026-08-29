import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { Briefcase, FileCheck, Users, CalendarCheck, Award, ArrowUpRight, Clock, Building } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RecruiterDashboard: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    recruiterApi.getDashboard()
      .then((res) => {
        if (res.success && res.data) {
          setData(res.data);
        } else {
          setError(res.message || 'Failed to load recruiter metrics');
        }
      })
      .catch((err) => setError(err.message || 'Error connecting to backend'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="page-wrapper"><div className="loading-spinner">Loading Recruiter Portal...</div></div>;
  }

  if (error) {
    return <div className="page-wrapper"><div className="error-message">{error}</div></div>;
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Recruiter Dashboard
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Live MongoDB Recruitment Metrics & Pipeline Diagnostics
          </p>
        </div>
        <Link to="/recruiter/profile/edit" className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Building size={16} /> Edit Profile
        </Link>
      </div>

      {/* Metrics Cards Grid */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(232, 93, 4, 0.12)', color: 'var(--camflow-autumn)' }}>
            <Briefcase size={22} />
          </div>
          <div>
            <div className="stat-label">Active Jobs</div>
            <div className="stat-value">{data?.activeJobs ?? 0}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(20, 110, 190, 0.12)', color: '#146ebe' }}>
            <FileCheck size={22} />
          </div>
          <div>
            <div className="stat-label">Total Applications</div>
            <div className="stat-value">{data?.totalApplications ?? 0}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#d97706' }}>
            <Clock size={22} />
          </div>
          <div>
            <div className="stat-label">New Applications</div>
            <div className="stat-value">{data?.newApplications ?? 0}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#059669' }}>
            <Users size={22} />
          </div>
          <div>
            <div className="stat-label">Shortlisted</div>
            <div className="stat-value">{data?.shortlistedCandidates ?? 0}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.12)', color: '#7c3aed' }}>
            <CalendarCheck size={22} />
          </div>
          <div>
            <div className="stat-label">Interview Stage</div>
            <div className="stat-value">{data?.interviewCandidates ?? 0}</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(157, 2, 8, 0.12)', color: 'var(--camflow-oxblood)' }}>
            <Award size={22} />
          </div>
          <div>
            <div className="stat-label">Selected / Placed</div>
            <div className="stat-value">{data?.selectedCandidates ?? 0}</div>
          </div>
        </div>
      </div>

      {/* Activity Stream & Quick Links */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--camflow-ink)' }}>
            Recent Recruitment Activity
          </h3>
          {!data?.recentActivity || data.recentActivity.length === 0 ? (
            <div className="empty-state">No recent recruitment activity</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {data.recentActivity.map((act: any, idx: number) => (
                <div key={idx} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '0.8rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>{act.candidateName}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{act.jobTitle} • {act.action}</div>
                  </div>
                  <span className={`badge badge-${act.status?.toLowerCase() || 'info'}`}>{act.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--camflow-ink)' }}>
            Recruiter Navigation Shortcuts
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            <Link to="/recruiter/jobs" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              View Jobs <ArrowUpRight size={16} />
            </Link>
            <Link to="/recruiter/applications" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              Review Apps <ArrowUpRight size={16} />
            </Link>
            <Link to="/recruiter/candidates" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              Candidate Pool <ArrowUpRight size={16} />
            </Link>
            <Link to="/recruiter/drives" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              Campus Drives <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
