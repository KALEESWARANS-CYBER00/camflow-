import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { orgApi } from '../services/api';
import { Organization } from '../types';
import { Building2, MapPin, Layers, GraduationCap, Phone, Mail, Globe, Shield, Edit2, Save, X, CheckCircle } from 'lucide-react';

export const OrganizationProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [org, setOrg] = useState<Organization | null>(null);
  const [activeSection, setActiveSection] = useState<'org' | 'campus' | 'academic' | 'placement' | 'contact' | 'admin'>('org');
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Editable Form Data
  const [formData, setFormData] = useState<Partial<Organization>>({});

  const fetchOrg = () => {
    if (user?.organizationId) {
      orgApi.getOrg(user.organizationId).then((res) => {
        if (res.success && res.data) {
          setOrg(res.data);
          setFormData(res.data);
        }
        setLoading(false);
      });
    }
  };

  useEffect(() => {
    fetchOrg();
  }, [user]);

  const handleSaveSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.organizationId) return;
    setSaving(true);
    setSuccessMsg('');

    const res = await orgApi.updateOrg(user.organizationId, formData);
    if (res.success && res.data) {
      setOrg(res.data);
      setEditingSection(null);
      setSuccessMsg('Section updated and saved to MongoDB!');
      setTimeout(() => setSuccessMsg(''), 3000);
    }
    setSaving(false);
  };

  if (loading) return <div className="page-wrapper"><p style={{ textAlign: 'center', padding: '2rem' }}>Loading institutional profile...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
          Organization Governance & Profile Settings
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          {org?.collegeName || 'Rathinam Global Deemed to be University'} — Institutional ERP Settings
        </p>
      </div>

      {successMsg && (
        <div className="alert alert-success" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <CheckCircle size={16} /> {successMsg}
        </div>
      )}

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* Left Side Section Navigation */}
        <div className="card" style={{ width: '240px', padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <button
            className={`sidebar-item ${activeSection === 'org' ? 'active' : ''}`}
            onClick={() => setActiveSection('org')}
            style={{ border: 'none', background: activeSection === 'org' ? 'rgba(250, 163, 7, 0.15)' : 'transparent', color: activeSection === 'org' ? 'var(--camflow-ochre)' : 'var(--camflow-ink)', cursor: 'pointer', textAlign: 'left' }}
          >
            <Building2 size={16} /> Organization Info
          </button>
          <button
            className={`sidebar-item ${activeSection === 'campus' ? 'active' : ''}`}
            onClick={() => setActiveSection('campus')}
            style={{ border: 'none', background: activeSection === 'campus' ? 'rgba(250, 163, 7, 0.15)' : 'transparent', color: activeSection === 'campus' ? 'var(--camflow-ochre)' : 'var(--camflow-ink)', cursor: 'pointer', textAlign: 'left' }}
          >
            <MapPin size={16} /> Campus Details
          </button>
          <button
            className={`sidebar-item ${activeSection === 'academic' ? 'active' : ''}`}
            onClick={() => setActiveSection('academic')}
            style={{ border: 'none', background: activeSection === 'academic' ? 'rgba(250, 163, 7, 0.15)' : 'transparent', color: activeSection === 'academic' ? 'var(--camflow-ochre)' : 'var(--camflow-ink)', cursor: 'pointer', textAlign: 'left' }}
          >
            <Layers size={16} /> Academic Setup
          </button>
          <button
            className={`sidebar-item ${activeSection === 'placement' ? 'active' : ''}`}
            onClick={() => setActiveSection('placement')}
            style={{ border: 'none', background: activeSection === 'placement' ? 'rgba(250, 163, 7, 0.15)' : 'transparent', color: activeSection === 'placement' ? 'var(--camflow-ochre)' : 'var(--camflow-ink)', cursor: 'pointer', textAlign: 'left' }}
          >
            <GraduationCap size={16} /> Placement Cell
          </button>
          <button
            className={`sidebar-item ${activeSection === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveSection('contact')}
            style={{ border: 'none', background: activeSection === 'contact' ? 'rgba(250, 163, 7, 0.15)' : 'transparent', color: activeSection === 'contact' ? 'var(--camflow-ochre)' : 'var(--camflow-ink)', cursor: 'pointer', textAlign: 'left' }}
          >
            <Mail size={16} /> Contact Details
          </button>
          <button
            className={`sidebar-item ${activeSection === 'admin' ? 'active' : ''}`}
            onClick={() => setActiveSection('admin')}
            style={{ border: 'none', background: activeSection === 'admin' ? 'rgba(250, 163, 7, 0.15)' : 'transparent', color: activeSection === 'admin' ? 'var(--camflow-ochre)' : 'var(--camflow-ink)', cursor: 'pointer', textAlign: 'left' }}
          >
            <Shield size={16} /> Administrative Info
          </button>
        </div>

        {/* Right Side Content Panel */}
        <div className="card" style={{ flex: 1 }}>
          {/* Section 1: Organization Info */}
          {activeSection === 'org' && (
            <div>
              <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="card-title">Organization Information</h3>
                {editingSection !== 'org' ? (
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingSection('org')}>
                    <Edit2 size={14} /> Edit Section
                  </button>
                ) : (
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingSection(null)}>
                    <X size={14} /> Cancel
                  </button>
                )}
              </div>

              {editingSection === 'org' ? (
                <form onSubmit={handleSaveSection}>
                  <div className="form-group">
                    <label className="form-label">University / College Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.collegeName || ''}
                      onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Placement Cell / Unit Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.organizationName || ''}
                      onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Official Website</label>
                    <input
                      type="url"
                      className="form-input"
                      value={formData.website || ''}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                      <Save size={14} /> {saving ? 'Saving...' : 'Save Organization Info'}
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>COLLEGE / UNIVERSITY</span>
                    <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{org?.collegeName}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>UNIT NAME</span>
                    <p style={{ fontSize: '0.95rem', fontWeight: 600 }}>{org?.organizationName}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>WEBSITE</span>
                    <p style={{ fontSize: '0.9rem' }}>
                      {org?.website ? <a href={org.website} target="_blank" rel="noreferrer" style={{ color: 'var(--camflow-ochre)' }}>{org.website} ↗</a> : 'Not specified'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section 2: Campus Details */}
          {activeSection === 'campus' && (
            <div>
              <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="card-title">Campus Information</h3>
                {editingSection !== 'campus' ? (
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingSection('campus')}>
                    <Edit2 size={14} /> Edit Section
                  </button>
                ) : (
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingSection(null)}>
                    <X size={14} /> Cancel
                  </button>
                )}
              </div>

              {editingSection === 'campus' ? (
                <form onSubmit={handleSaveSection}>
                  <div className="form-group">
                    <label className="form-label">Campus Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={formData.campusName || ''}
                      onChange={(e) => setFormData({ ...formData, campusName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Campus Address</label>
                    <textarea
                      rows={3}
                      className="form-textarea"
                      value={formData.campusAddress || ''}
                      onChange={(e) => setFormData({ ...formData, campusAddress: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                      <Save size={14} /> Save Campus Details
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>CAMPUS NAME</span>
                    <p style={{ fontSize: '1.05rem', fontWeight: 700 }}>{org?.campusName || 'Rathinam Tech Zone Campus'}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>ADDRESS</span>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{org?.campusAddress || 'Pollachi Main Road, Eachanari, Coimbatore, Tamil Nadu 641021'}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section 3: Academic Setup */}
          {activeSection === 'academic' && (
            <div>
              <h3 className="card-title" style={{ marginBottom: '1rem' }}>Academic Setup & Batches</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>ACTIVE DEPARTMENTS ({org?.departments?.length || 0})</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                    {org?.departments?.map((d) => (
                      <span key={d} style={{ padding: '0.25rem 0.6rem', background: 'rgba(59, 130, 246, 0.12)', color: '#2563eb', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 600 }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>GRADUATION BATCHES ({org?.graduationBatches?.length || 0})</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                    {org?.graduationBatches?.map((b) => (
                      <span key={b} style={{ padding: '0.25rem 0.6rem', background: 'rgba(250, 163, 7, 0.15)', color: 'var(--camflow-ochre)', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700 }}>
                        Batch {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section 4: Placement Cell */}
          {activeSection === 'placement' && (
            <div>
              <h3 className="card-title" style={{ marginBottom: '1rem' }}>Placement Cell Configuration</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>PLACEMENT CELL</span>
                  <p style={{ fontSize: '1rem', fontWeight: 700 }}>RGU Training & Placement Cell</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>OFFICE LOCATION</span>
                  <p style={{ fontSize: '0.9rem' }}>Block A, Administration Building, RGU Campus</p>
                </div>
              </div>
            </div>
          )}

          {/* Section 5: Contact Details */}
          {activeSection === 'contact' && (
            <div>
              <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="card-title">Placement Cell Contact Details</h3>
                {editingSection !== 'contact' ? (
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingSection('contact')}>
                    <Edit2 size={14} /> Edit Section
                  </button>
                ) : (
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditingSection(null)}>
                    <X size={14} /> Cancel
                  </button>
                )}
              </div>

              {editingSection === 'contact' ? (
                <form onSubmit={handleSaveSection}>
                  <div className="form-group">
                    <label className="form-label">Contact Email</label>
                    <input
                      type="email"
                      className="form-input"
                      value={formData.contactEmail || ''}
                      onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Phone</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={formData.contactPhone || ''}
                      onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                      <Save size={14} /> Save Contact Details
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>OFFICIAL EMAIL</span>
                    <p style={{ fontSize: '0.95rem', fontWeight: 600 }}>{org?.contactEmail || 'placement@rathinam.in'}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>OFFICIAL PHONE</span>
                    <p style={{ fontSize: '0.95rem', fontWeight: 600 }}>{org?.contactPhone || '+91 422 4040900'}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Section 6: Administrative Info */}
          {activeSection === 'admin' && (
            <div>
              <h3 className="card-title" style={{ marginBottom: '1rem' }}>Administrative Metadata</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>ORGANIZATION ID</span>
                  <p style={{ fontSize: '0.85rem', fontFamily: 'monospace', fontWeight: 700, color: 'var(--camflow-oxblood)' }}>{org?.id}</p>
                </div>
                <div>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>CREATED AT</span>
                  <p style={{ fontSize: '0.85rem' }}>{org?.createdAt ? new Date(org.createdAt).toLocaleString() : 'N/A'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
