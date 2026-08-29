import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { RecruiterProfile } from '../types';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft } from 'lucide-react';

export const RecruiterEditProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Partial<RecruiterProfile>>({
    name: '',
    mobileNumber: '',
    designation: '',
    company: '',
    linkedin: '',
    bio: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    recruiterApi.getProfile().then((res) => {
      if (res.success && res.data) {
        setFormData({
          name: res.data.name || '',
          mobileNumber: res.data.mobileNumber || '',
          designation: res.data.designation || '',
          company: res.data.company || '',
          linkedin: res.data.linkedin || '',
          bio: res.data.bio || '',
        });
      }
    }).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await recruiterApi.updateProfile(formData);
      if (res.success) {
        setMessage('Profile updated successfully in MongoDB Atlas!');
        setTimeout(() => navigate('/recruiter/profile'), 1000);
      } else {
        setMessage('Failed to update profile: ' + res.message);
      }
    } catch (err: any) {
      setMessage('Error saving profile changes');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Profile...</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate('/recruiter/profile')} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Edit Recruiter Profile</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Update Corporate Credentials & Information</p>
        </div>
      </div>

      {message && (
        <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-danger'}`} style={{ marginBottom: '1rem' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card" style={{ maxWidth: '700px' }}>
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label">Company Name</label>
          <input
            type="text"
            className="form-control"
            value={formData.company || ''}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            required
          />
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label">Designation</label>
          <input
            type="text"
            className="form-control"
            value={formData.designation || ''}
            onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
            required
          />
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label">Mobile Number</label>
          <input
            type="text"
            className="form-control"
            value={formData.mobileNumber || ''}
            onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
          />
        </div>

        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label className="form-label">LinkedIn URL</label>
          <input
            type="text"
            className="form-control"
            value={formData.linkedin || ''}
            onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
          />
        </div>

        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label className="form-label">Bio / Profile Summary</label>
          <textarea
            className="form-control"
            rows={4}
            value={formData.bio || ''}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button type="button" onClick={() => navigate('/recruiter/profile')} className="btn btn-outline">Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Save size={16} /> {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};
