import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileApi } from '../services/api';
import { ManagerProfile } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { Edit3 } from 'lucide-react';

export const ManagerProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<ManagerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) setProfile(res.data.profile);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="page-wrapper"><p>Loading profile...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Manager Profile</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Organization Manager credentials</p>
        </div>
        <Link to="/org-manager/profile/edit" className="btn btn-primary">
          <Edit3 size={18} /> Edit Profile
        </Link>
      </div>

      <ProfileCompletionCard editLink="/org-manager/profile/edit" />

      <div className="card">
        <div className="grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Full Name</span>
              <span style={{ fontWeight: 600 }}>{profile?.name || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Email</span>
              <span style={{ fontWeight: 600 }}>{profile?.email || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Mobile Number</span>
              <span style={{ fontWeight: 600 }}>{profile?.mobileNumber || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Designation</span>
              <span>{profile?.designation || 'Senior Placement Officer'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>LinkedIn</span>
              <span>{profile?.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin} ↗</a> : 'Not set'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Bio</span>
              <span>{profile?.bio || 'Not provided'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
