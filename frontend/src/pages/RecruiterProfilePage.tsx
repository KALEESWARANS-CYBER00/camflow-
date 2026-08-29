import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { RecruiterProfile } from '../types';
import { Link } from 'react-router-dom';
import { User, Building, Mail, Phone, Briefcase, MapPin, Linkedin, Edit, ShieldCheck } from 'lucide-react';

export const RecruiterProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<RecruiterProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recruiterApi.getProfile().then((res) => {
      if (res.success && res.data) {
        setProfile(res.data);
      }
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Profile...</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Corporate Recruiter Profile</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Enterprise Account & Contact Details</p>
        </div>
        <Link to="/recruiter/profile/edit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Edit size={16} /> Edit Profile
        </Link>
      </div>

      <div className="card" style={{ maxWidth: '800px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%', background: 'var(--camflow-autumn)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 700
          }}>
            {profile?.name ? profile.name.charAt(0).toUpperCase() : <User size={40} />}
          </div>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{profile?.name || 'Recruiter'}</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--camflow-oxblood)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
              <ShieldCheck size={16} /> Verified Corporate Recruiter
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ gap: '1.2rem' }}>
          <div>
            <div className="label-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <Mail size={14} /> Email Address
            </div>
            <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{profile?.email || 'N/A'}</div>
          </div>

          <div>
            <div className="label-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <Phone size={14} /> Mobile Number
            </div>
            <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{profile?.mobileNumber || 'Not provided'}</div>
          </div>

          <div>
            <div className="label-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <Building size={14} /> Company
            </div>
            <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{profile?.company || 'N/A'}</div>
          </div>

          <div>
            <div className="label-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <Briefcase size={14} /> Designation
            </div>
            <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{profile?.designation || 'Technical Recruiter'}</div>
          </div>

          <div>
            <div className="label-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <Linkedin size={14} /> LinkedIn
            </div>
            <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{profile?.linkedin || 'Not linked'}</div>
          </div>

          <div>
            <div className="label-text" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <MapPin size={14} /> Location / HQ
            </div>
            <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>Corporate HQ</div>
          </div>
        </div>

        {profile?.bio && (
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <div className="label-text" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Bio / Notes</div>
            <p style={{ marginTop: '0.4rem', color: 'var(--camflow-ink)', fontSize: '0.95rem' }}>{profile.bio}</p>
          </div>
        )}
      </div>
    </div>
  );
};
