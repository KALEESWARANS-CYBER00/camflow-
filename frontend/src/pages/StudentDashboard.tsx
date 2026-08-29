import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { studentApi, profileApi } from '../services/api';
import { StudentDashboardData, StudentProfile } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import {
  GraduationCap,
  Award,
  FileText,
  Briefcase,
  CheckCircle2,
  Clock,
  Send,
  Building,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  CalendarCheck
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [dashData, setDashData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [profRes, dashRes] = await Promise.all([
          profileApi.getProfile(),
          studentApi.getDashboard(),
        ]);
        if (profRes.success && profRes.data) {
          setProfile(profRes.data.profile as StudentProfile);
        }
        if (dashRes.success && dashRes.data) {
          setDashData(dashRes.data);
        }
      } catch (err) {
        console.error('Failed to load student dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading your placement dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Welcome back, {profile?.name || user?.email}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            RGU Student Placement Portal · {profile?.department || 'Department Pending'} ({profile?.graduationYear || 2026})
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => navigate('/student/jobs')} className="btn btn-primary">
            <Briefcase size={16} /> Explore Jobs
          </button>
          <button onClick={() => navigate('/student/placement-status')} className="btn btn-secondary">
            <ShieldCheck size={16} /> Placement Status
          </button>
        </div>
      </div>

      <ProfileCompletionCard editLink="/student/profile/edit" />

      {/* Metrics Grid */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ borderLeft: '4px solid var(--camflow-ochre)', cursor: 'pointer' }} onClick={() => navigate('/student/jobs')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>ELIGIBLE JOBS</span>
            <Briefcase size={18} color="var(--camflow-ochre)" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            {dashData?.totalEligibleJobs || 0}
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)' }}>View active postings ↗</span>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--camflow-autumn)', cursor: 'pointer' }} onClick={() => navigate('/student/applications')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>APPLICATIONS</span>
            <Send size={18} color="var(--camflow-autumn)" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            {dashData?.totalAppliedJobs || 0}
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--camflow-autumn)' }}>Track status timeline ↗</span>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--camflow-dark-orange)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>SHORTLISTED</span>
            <CheckCircle2 size={18} color="var(--camflow-dark-orange)" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            {dashData?.shortlistedCount || 0}
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Interviews: {dashData?.interviewCount || 0}</span>
        </div>

        <div className="card" style={{ borderLeft: '4px solid #16a34a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>PLACED / OFFERS</span>
            <Award size={18} color="#16a34a" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#16a34a' }}>
            {dashData?.placedCount || dashData?.selectedCount || 0}
          </h2>
          <span style={{ fontSize: '0.8rem', color: '#16a34a' }}>Official campus result</span>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: '2rem' }}>
        {/* Recommended Jobs */}
        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title">Recommended Jobs for You</h3>
            <button onClick={() => navigate('/student/recommended-jobs')} className="btn btn-secondary btn-sm">
              View All <ArrowRight size={14} />
            </button>
          </div>
          {dashData?.recommendedJobs && dashData.recommendedJobs.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {dashData.recommendedJobs.map((job) => (
                <div
                  key={job.id}
                  style={{
                    padding: '0.85rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'var(--bg-app)',
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>{job.jobTitle}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.2rem 0' }}>
                      <Building size={12} style={{ display: 'inline', marginRight: '4px' }} />
                      {job.companyName} · {job.location || 'Pan India'}
                    </p>
                    <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>
                      {job.ctcLpa ? `${job.ctcLpa} LPA` : 'Best in Industry'}
                    </span>
                  </div>
                  <button onClick={() => navigate(`/student/jobs/${job.id}`)} className="btn btn-primary btn-sm">
                    View
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', padding: '1.5rem 0' }}>
              No active job recommendations currently match your department.
            </p>
          )}
        </div>

        {/* Recent Applications */}
        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title">Recent Applications</h3>
            <button onClick={() => navigate('/student/applications')} className="btn btn-secondary btn-sm">
              View All <ArrowRight size={14} />
            </button>
          </div>
          {dashData?.recentApplications && dashData.recentApplications.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {dashData.recentApplications.map((app) => (
                <div
                  key={app.id}
                  style={{
                    padding: '0.85rem',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'var(--bg-app)',
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>{app.jobTitle}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.2rem 0' }}>
                      {app.companyName}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Applied: {new Date(app.appliedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <span className={`badge ${app.stage === 'SHORTLISTED' ? 'badge-warning' : app.stage === 'SELECTED' || app.stage === 'OFFER_ISSUED' ? 'badge-success' : app.stage === 'REJECTED' ? 'badge-danger' : 'badge-info'}`}>
                    {app.stage}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                You haven't submitted any job applications yet.
              </p>
              <button onClick={() => navigate('/student/jobs')} className="btn btn-primary btn-sm">
                Apply for Campus Jobs
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid-3">
        <div className="card" onClick={() => navigate('/student/drives')} style={{ cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <CalendarCheck size={20} color="var(--camflow-ochre)" />
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Campus Placement Drives</h4>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Check upcoming and ongoing placement drives, drive venues, schedules, and participating companies.
          </p>
        </div>

        <div className="card" onClick={() => navigate('/student/skills')} style={{ cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <TrendingUp size={20} color="var(--camflow-autumn)" />
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Technical Skills Profile</h4>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Manage your verified skills and certifications to boost ATS matching for engineering job roles.
          </p>
        </div>

        <div className="card" onClick={() => navigate('/student/resume')} style={{ cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <FileText size={20} color="var(--camflow-dark-orange)" />
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Resumes & Portfolios</h4>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Maintain role-specific resumes and portfolio links. Historical versions are preserved per application.
          </p>
        </div>
      </div>
    </div>
  );
};
