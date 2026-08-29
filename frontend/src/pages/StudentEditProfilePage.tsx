import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileApi, departmentApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StudentProfile, Department } from '../types';
import { Save, ArrowLeft } from 'lucide-react';

export const StudentEditProfilePage: React.FC = () => {
  const [formData, setFormData] = useState<StudentProfile>({});
  const [departments, setDepartments] = useState<Department[]>([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const profRes = await profileApi.getProfile();
        if (profRes.success && profRes.data) {
          setFormData(profRes.data.profile || {});
        }

        if (user?.organizationId) {
          const deptRes = await departmentApi.getActiveDepartments(user.organizationId);
          if (deptRes.success && deptRes.data) {
            setDepartments(deptRes.data);
          }
        }
      } catch (err) {
        console.error('Error loading student profile data', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? undefined : Number(value)) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);

    try {
      const res = await profileApi.updateStudent(formData);
      if (res.success) {
        setMessage('Profile updated successfully!');
        await refreshProfile();
        setTimeout(() => navigate('/student/profile'), 1200);
      } else {
        setError(res.error?.message || 'Update failed.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="page-wrapper"><p>Loading profile form...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate('/student/profile')} className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Edit Student Profile</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Update academic and professional details</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="grid-2">
          {/* Required Fields Section */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title" style={{ color: 'var(--camflow-ochre)' }}>Mandatory Fields</h3>
            </div>

            <div className="form-group">
              <label className="form-label">Roll Number *</label>
              <input
                type="text"
                name="rollNumber"
                className="form-input"
                value={formData.rollNumber || ''}
                onChange={handleChange}
                required
              />
            </div>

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
              <label className="form-label">Department *</label>
              <select
                name="department"
                className="form-select"
                value={formData.department || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select RGU Department</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.departmentName}>
                    {dept.departmentName} ({dept.code})
                  </option>
                ))}
                {/* Fallback if list is empty */}
                {departments.length === 0 && (
                  <option value="Department of Computer Science & Engineering">Department of Computer Science & Engineering</option>
                )}
              </select>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Graduation Year *</label>
                <input
                  type="number"
                  name="graduationYear"
                  className="form-input"
                  value={formData.graduationYear || 2026}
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
                  placeholder="+91 9876543210"
                  required
                />
              </div>
            </div>

            <div className="grid-3">
              <div className="form-group">
                <label className="form-label">UG CGPA *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  name="ugCgpa"
                  className="form-input"
                  value={formData.ugCgpa !== undefined ? formData.ugCgpa : ''}
                  onChange={handleChange}
                  placeholder="8.5"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">SSLC % *</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  name="sslcPercentage"
                  className="form-input"
                  value={formData.sslcPercentage !== undefined ? formData.sslcPercentage : ''}
                  onChange={handleChange}
                  placeholder="92.5"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">HSC % *</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  name="hscPercentage"
                  className="form-input"
                  value={formData.hscPercentage !== undefined ? formData.hscPercentage : ''}
                  onChange={handleChange}
                  placeholder="90.0"
                  required
                />
              </div>
            </div>
          </div>

          {/* Optional Fields Section */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Optional Profile Fields</h3>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select
                  name="gender"
                  className="form-select"
                  value={formData.gender || ''}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Residency</label>
                <select
                  name="hostelOrDayScholar"
                  className="form-select"
                  value={formData.hostelOrDayScholar || ''}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="Hosteller">Hosteller</option>
                  <option value="Day Scholar">Day Scholar</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">GitHub Profile URL</label>
              <input
                type="url"
                name="github"
                className="form-input"
                value={formData.github || ''}
                onChange={handleChange}
                placeholder="https://github.com/username"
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
                placeholder="https://linkedin.com/in/username"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Portfolio Website</label>
              <input
                type="url"
                name="portfolio"
                className="form-input"
                value={formData.portfolio || ''}
                onChange={handleChange}
                placeholder="https://myportfolio.dev"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Resume Google Drive / Document Link</label>
              <input
                type="url"
                name="resumeLink"
                className="form-input"
                value={formData.resumeLink || ''}
                onChange={handleChange}
                placeholder="https://drive.google.com/..."
              />
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button type="button" onClick={() => navigate('/student/profile')} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={18} />
            {saving ? 'Saving Profile...' : 'Save Profile Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};
