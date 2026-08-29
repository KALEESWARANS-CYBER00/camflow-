import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { profileApi, userApi } from '../services/api';
import { ManagerProfile, User } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { Briefcase, Users, FileCheck, ShieldCheck } from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ManagerProfile | null>(null);
  const [members, setMembers] = useState<User[]>([]);

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) setProfile(res.data.profile);
    });

    if (user?.organizationId) {
      userApi.getUsersByOrg(user.organizationId).then((res) => {
        if (res.success && res.data) {
          // Filter members assigned to this manager or all members
          setMembers(res.data.filter((u) => u.role === 'ORG_MEMBER'));
        }
      });
    }
  }, [user]);

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>
          Manager Dashboard 👔
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Placement Operations & Team Coordination
        </p>
      </div>

      <ProfileCompletionCard editLink="/org-manager/profile/edit" />

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(245, 158, 11, 0.15)', borderRadius: 'var(--radius-md)', color: '#fcd34d' }}>
              <Briefcase size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Designation</span>
              <h3 style={{ fontSize: '1.05rem' }}>{profile?.designation || 'Senior Placement Officer'}</h3>
            </div>
          </div>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Role: Organization Manager
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(59, 130, 246, 0.15)', borderRadius: 'var(--radius-md)', color: '#60a5fa' }}>
              <Users size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placement Team Members</span>
              <h3 style={{ fontSize: '1.25rem', color: '#60a5fa' }}>{members.length} Members</h3>
            </div>
          </div>
          <Link to="/org-manager/members" style={{ fontSize: '0.825rem' }}>View Assigned Team ↗</Link>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: 'var(--radius-md)', color: '#34d399' }}>
              <ShieldCheck size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Multi-Tenant Access</span>
              <h3 style={{ fontSize: '1.05rem', color: '#34d399' }}>Scoped to Organization</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
