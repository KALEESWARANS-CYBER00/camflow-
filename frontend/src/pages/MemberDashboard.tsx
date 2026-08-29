import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileApi } from '../services/api';
import { MemberProfile } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { Users, FileCheck, ShieldCheck } from 'lucide-react';

export const MemberDashboard: React.FC = () => {
  const [profile, setProfile] = useState<MemberProfile | null>(null);

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) setProfile(res.data.profile);
    });
  }, []);

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>
          Member Dashboard 💼
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Placement Cell Staff Portal
        </p>
      </div>

      <ProfileCompletionCard editLink="/org-member/profile/edit" />

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(59, 130, 246, 0.15)', borderRadius: 'var(--radius-md)', color: '#60a5fa' }}>
              <Users size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Assigned Team Lead / Manager</span>
              <h3 style={{ fontSize: '1.05rem' }}>
                {profile?.assignedManagerId ? `Manager ID: ${profile.assignedManagerId}` : 'Unassigned'}
              </h3>
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: 'var(--radius-md)', color: '#34d399' }}>
              <ShieldCheck size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Multi-Tenant Isolation</span>
              <h3 style={{ fontSize: '1.05rem', color: '#34d399' }}>Active & Enforced</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
