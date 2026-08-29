import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { AdminProfile } from '../types';
import { Save, ArrowLeft } from 'lucide-react';

export const AdminEditProfilePage: React.FC = () => {
  const [formData, setFormData] = useState<AdminProfile>({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { refreshProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) setFormData(res.data.profile || {});
      setLoading(false);
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);

    try {
      const res = await profileApi.updateAdmin(formData);
      if (res.success) {
        setMessage('Admin profile updated!');
        await refreshProfile();
        setTimeout(() => navigate('/org-admin/profile'), 1200);
      } else {
        setError(res.error?.message || 'Update failed.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-wrapper"><p>Loading form...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate('/org-admin/profile')} className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Edit Admin Profile</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Update contact & bio information</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="card">
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="name"
                className="form-input"
                value={formData.name || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Mobile Number *</label>
              <input
                type="tel"
                name="mobileNumber"
                className="form-input"
                value={formData.mobileNumber || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Designation</label>
              <input
                type="text"
                name="designation"
                className="form-input"
                value={formData.designation || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">LinkedIn Profile URL</label>
              <input
                type="url"
                name="linkedin"
                className="form-input"
                value={formData.linkedin || ''}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Administrator Bio</label>
            <textarea
              name="bio"
              className="form-textarea"
              rows={3}
              value={formData.bio || ''}
              onChange={handleChange}
            />
          </div>

          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button type="button" onClick={() => navigate('/org-admin/profile')} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
