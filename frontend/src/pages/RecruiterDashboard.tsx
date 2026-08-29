import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileApi } from '../services/api';
import { RecruiterProfile } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { Building, CheckCircle2 } from 'lucide-react';

export const RecruiterDashboard: React.FC = () => {
  const [profile, setProfile] = useState<RecruiterProfile | null>(null);

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) setProfile(res.data.profile);
    });
  }, []);

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
          Recruiter Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Corporate Campus Hiring & Recruitment Portal
        </p>
      </div>

      <ProfileCompletionCard editLink="/recruiter/profile/edit" />

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(232, 93, 4, 0.12)', borderRadius: 'var(--radius-md)', color: 'var(--camflow-autumn)' }}>
              <Building size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Corporate Entity</span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{profile?.company || 'Nexus Tech Innovations'}</h3>
            </div>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Designation: {profile?.designation || 'Talent Acquisition Lead'}
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(157, 2, 8, 0.12)', borderRadius: 'var(--radius-md)', color: 'var(--camflow-oxblood)' }}>
              <CheckCircle2 size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Verification Status</span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-oxblood)' }}>Verified Recruiter Account</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
