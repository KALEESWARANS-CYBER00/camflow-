import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orgApi } from '../services/api';
import { Organization } from '../types';
import { Save, ArrowLeft } from 'lucide-react';

export const OrganizationEditPage: React.FC = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState<Partial<Organization>>({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.organizationId) {
      orgApi.getOrg(user.organizationId).then((res) => {
        if (res.success && res.data) setFormData(res.data);
        setLoading(false);
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);

    try {
      if (user?.organizationId) {
        const res = await orgApi.updateOrg(user.organizationId, formData);
        if (res.success) {
          setMessage('Organization updated successfully!');
          setTimeout(() => navigate('/org-admin/organization'), 1200);
        } else {
          setError(res.error?.message || 'Update failed.');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to update organization.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-wrapper"><p>Loading form...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate('/org-admin/organization')} className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Edit Organization Profile</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Update college and placement cell details</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="card">
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">College / University Name *</label>
              <input
                type="text"
                name="collegeName"
                className="form-input"
                value={formData.collegeName || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Organization / Cell Name *</label>
              <input
                type="text"
                name="organizationName"
                className="form-input"
                value={formData.organizationName || ''}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Campus Name</label>
              <input
                type="text"
                name="campusName"
                className="form-input"
                value={formData.campusName || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Campus Address</label>
              <input
                type="text"
                name="campusAddress"
                className="form-input"
                value={formData.campusAddress || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official Website</label>
              <input
                type="url"
                name="website"
                className="form-input"
                value={formData.website || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Placement Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                className="form-input"
                value={formData.contactEmail || ''}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Contact Phone Number</label>
              <input
                type="tel"
                name="contactPhone"
                className="form-input"
                value={formData.contactPhone || ''}
                onChange={handleChange}
              />
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button type="button" onClick={() => navigate('/org-admin/organization')} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Organization Details'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
