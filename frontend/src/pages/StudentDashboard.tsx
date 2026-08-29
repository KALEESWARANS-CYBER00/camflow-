import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileApi } from '../services/api';
import { StudentProfile } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { GraduationCap, Award, FileText } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) {
        setProfile(res.data.profile as StudentProfile);
      }
    });
  }, []);

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
          Welcome back, {profile?.name || user?.email}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Student Placement Dashboard & Academic Profile Management
        </p>
      </div>

      <ProfileCompletionCard editLink="/student/profile/edit" />

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(232, 93, 4, 0.12)', borderRadius: 'var(--radius-md)', color: 'var(--camflow-autumn)' }}>
              <GraduationCap size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Academic Branch</span>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{profile?.department || 'Not Specified'}</h3>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Graduation Batch: {profile?.graduationYear || '2026'}
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(250, 163, 7, 0.12)', borderRadius: 'var(--radius-md)', color: 'var(--camflow-amber)' }}>
              <Award size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>UG Cumulative CGPA</span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>
                {profile?.ugCgpa ? `${profile.ugCgpa} / 10.0` : 'Pending'}
              </h3>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            SSLC: {profile?.sslcPercentage ? `${profile.sslcPercentage}%` : 'N/A'} | HSC: {profile?.hscPercentage ? `${profile.hscPercentage}%` : 'N/A'}
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(157, 2, 8, 0.12)', borderRadius: 'var(--radius-md)', color: 'var(--camflow-oxblood)' }}>
              <FileText size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placement Resume</span>
              <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>
                {profile?.resumeLink ? (
                  <a href={profile.resumeLink} target="_blank" rel="noreferrer" style={{ color: 'var(--camflow-ochre)' }}>View Resume ↗</a>
                ) : (
                  <span style={{ color: 'var(--camflow-brick)' }}>Not Uploaded</span>
                )}
              </h3>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Roll No: {profile?.rollNumber || 'Not Set'}
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>Placement System Status</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: '1.6' }}>
          Your student profile serves as your institutional credential for campus placement eligibility. Ensure all required academic marks (SSLC, HSC, UG CGPA) and contact details are accurate before upcoming company drives commence.
        </p>
      </div>
    </div>
  );
};
