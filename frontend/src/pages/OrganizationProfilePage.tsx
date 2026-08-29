import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orgApi } from '../services/api';
import { Organization } from '../types';
import { Building2, Globe, Mail, Phone, MapPin, Edit3 } from 'lucide-react';

export const OrganizationProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [org, setOrg] = useState<Organization | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.organizationId) {
      orgApi.getOrg(user.organizationId).then((res) => {
        if (res.success && res.data) setOrg(res.data);
        setLoading(false);
      });
    }
  }, [user]);

  if (loading) return <div className="page-wrapper"><p>Loading organization details...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Organization Profile</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Institutional placement cell details</p>
        </div>
        <Link to="/org-admin/organization/edit" className="btn btn-primary">
          <Edit3 size={18} /> Edit Organization
        </Link>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="logo-icon" style={{ width: '56px', height: '56px' }}>
            <Building2 size={30} color="#ffffff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem' }}>{org?.collegeName}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{org?.organizationName}</p>
          </div>
        </div>

        <div className="grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Campus Name</span>
              <span style={{ fontWeight: 600 }}>{org?.campusName || 'Main Campus'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Campus Address</span>
              <span>{org?.campusAddress || 'Not set'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Official Website</span>
              <span>{org?.website ? <a href={org.website} target="_blank" rel="noreferrer">{org.website} ↗</a> : 'Not set'}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Placement Contact Email</span>
              <span style={{ fontWeight: 600 }}>{org?.contactEmail || 'Not set'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Contact Phone</span>
              <span>{org?.contactPhone || 'Not set'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-3">
        <div className="card">
          <h3 className="card-title" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Active Departments</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {org?.departments?.map((d) => (
              <span key={d} style={{ padding: '0.25rem 0.6rem', background: 'rgba(59, 130, 246, 0.15)', color: '#93c5fd', borderRadius: 'var(--radius-full)', fontSize: '0.8rem' }}>
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Academic Programs</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {org?.programs?.map((p) => (
              <span key={p} style={{ padding: '0.25rem 0.6rem', background: 'rgba(16, 185, 129, 0.15)', color: '#6ee7b7', borderRadius: 'var(--radius-full)', fontSize: '0.8rem' }}>
                {p}
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Graduation Batches</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {org?.graduationBatches?.map((b) => (
              <span key={b} style={{ padding: '0.25rem 0.6rem', background: 'rgba(168, 85, 247, 0.15)', color: '#d8b4fe', borderRadius: 'var(--radius-full)', fontSize: '0.8rem' }}>
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
