import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { profileApi } from '../services/api';
import { AdminProfile } from '../types';
import { User, Mail, Phone, Edit3, Shield, CheckCircle, Clock } from 'lucide-react';

export const AdminProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) setProfile(res.data.profile);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="page-wrapper"><p style={{ textAlign: 'center', padding: '2rem' }}>Loading personal profile...</p></div>;

  // Calculate profile completion
  const missingFields: string[] = [];
  if (!profile?.name) missingFields.push('Full Name');
  if (!profile?.email) missingFields.push('Work Email');
  if (!profile?.mobileNumber) missingFields.push('Mobile Number');
  if (!profile?.designation) missingFields.push('Designation');

  const totalFields = 4;
  const completedFields = totalFields - missingFields.length;
  const completionPercent = Math.round((completedFields / totalFields) * 100);

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Admin Personal Account Profile
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Personal administrative credentials and profile governance for Rathinam Global Deemed to be University
          </p>
        </div>

        <Link to="/org-admin/profile/edit" className="btn btn-primary">
          <Edit3 size={16} /> Edit Profile
        </Link>
      </div>

      {/* Completion Status Indicator */}
      <div className="card" style={{ marginBottom: '1.5rem', background: completionPercent === 100 ? 'rgba(16, 185, 129, 0.05)' : '#fffdf5', borderLeft: completionPercent === 100 ? '4px solid #059669' : '4px solid var(--camflow-orange)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {completionPercent === 100 ? (
                <CheckCircle size={18} color="#059669" />
              ) : (
                <Shield size={18} color="var(--camflow-ochre)" />
              )}
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>
                Profile {completionPercent}% Complete
              </h3>
            </div>
            {missingFields.length > 0 ? (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                Missing details: {missingFields.join(', ')}
              </p>
            ) : (
              <p style={{ fontSize: '0.8rem', color: '#059669', marginTop: '0.2rem' }}>
                Your administrative profile details are fully verified and up to date.
              </p>
            )}
          </div>

          <div style={{ width: '120px', height: '8px', background: '#e5e7eb', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ width: `${completionPercent}%`, height: '100%', background: completionPercent === 100 ? '#059669' : 'var(--camflow-orange)' }} />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 className="card-title">Administrative Details</h3>
          <span className="role-badge org_admin">ORG ADMIN</span>
        </div>

        <div className="grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>FULL NAME</span>
              <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{profile?.name || user?.email.split('@')[0]}</p>
            </div>

            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>WORK EMAIL</span>
              <p style={{ fontSize: '0.95rem', fontWeight: 600 }}>{profile?.email || user?.email}</p>
            </div>

            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>MOBILE NUMBER</span>
              <p style={{ fontSize: '0.95rem', fontWeight: 600 }}>{profile?.mobileNumber || 'Not specified'}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>DESIGNATION</span>
              <p style={{ fontSize: '0.95rem', fontWeight: 600 }}>{profile?.designation || 'Head of Institutional Placements'}</p>
            </div>

            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>LINKEDIN PROFILE</span>
              <p style={{ fontSize: '0.9rem' }}>
                {profile?.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--camflow-ochre)' }}>{profile.linkedin} ↗</a> : 'Not provided'}
              </p>
            </div>

            <div style={{ paddingBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>BIOGRAPHY</span>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{profile?.bio || 'Head of Placement & Career Development Cell at Rathinam Global Deemed to be University.'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
