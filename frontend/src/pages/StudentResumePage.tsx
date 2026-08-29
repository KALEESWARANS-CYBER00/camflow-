import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { profileApi, studentApi } from '../services/api';
import { StudentProfile, ResumeItem } from '../types';
import { FileText, Plus, Trash2, CheckCircle2, ExternalLink, Link as LinkIcon, Globe } from 'lucide-react';

export const StudentResumePage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [title, setTitle] = useState<string>('');
  const [url, setUrl] = useState<string>('');
  const [role, setRole] = useState<string>('Software Engineer');
  const [isDefault, setIsDefault] = useState<boolean>(false);
  const [adding, setAdding] = useState<boolean>(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Link form
  const [github, setGithub] = useState<string>('');
  const [linkedin, setLinkedin] = useState<string>('');
  const [portfolio, setPortfolio] = useState<string>('');

  const loadProfile = async () => {
    try {
      setLoading(true);
      const res = await profileApi.getProfile();
      if (res.success && res.data) {
        const p = res.data.profile as StudentProfile;
        setProfile(p);
        setGithub(p.github || '');
        setLinkedin(p.linkedin || '');
        setPortfolio(p.portfolio || '');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleAddResume = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) return;
    setAdding(true);
    setMsg(null);
    try {
      const res = await studentApi.addResume({ title, url, role, isDefault });
      if (res.success && res.data) {
        setProfile(res.data);
        setTitle('');
        setUrl('');
        setMsg({ type: 'success', text: 'Resume added successfully to placement credentials.' });
      } else {
        setMsg({ type: 'error', text: res.error?.message || 'Failed to add resume.' });
      }
    } catch (err: any) {
      setMsg({ type: 'error', text: err.response?.data?.error?.message || 'Error adding resume.' });
    } finally {
      setAdding(false);
    }
  };

  const handleDeleteResume = async (resumeId: string) => {
    try {
      const res = await studentApi.deleteResume(resumeId);
      if (res.success && res.data) setProfile(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveLinks = async () => {
    if (!profile) return;
    setMsg(null);
    try {
      const updated = { ...profile, github, linkedin, portfolio };
      const res = await profileApi.updateStudent(updated);
      if (res.success) {
        setMsg({ type: 'success', text: 'Professional profile links updated.' });
        await loadProfile();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading resume repository...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText color="var(--camflow-ochre)" size={24} /> Resumes & Portfolio Repository
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Manage role-targeted placement resumes and online portfolio links.
          </p>
        </div>
        <button onClick={() => navigate('/student/profile')} className="btn btn-secondary btn-sm">
          My Profile
        </button>
      </div>

      {msg && (
        <div className={`alert ${msg.type === 'success' ? 'alert-success' : 'alert-error'}`} style={{ marginBottom: '1rem' }}>
          {msg.text}
        </div>
      )}

      {/* Add Resume Form */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>Add New Resume Version</h3>
        <form onSubmit={handleAddResume}>
          <div className="grid-2" style={{ marginBottom: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Resume Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. SDE Resume 2026, Data Analyst Resume"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Target Role</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Full Stack Developer, DevOps"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Drive / Cloud PDF URL</label>
            <input
              type="url"
              className="form-input"
              placeholder="https://drive.google.com/file/d/... or Hosted PDF URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.target.checked)}
              />
              Set as Primary Default Resume for One-Click Applications
            </label>
            <button type="submit" className="btn btn-primary" disabled={adding}>
              <Plus size={16} /> {adding ? 'Adding...' : 'Add Resume'}
            </button>
          </div>
        </form>
      </div>

      {/* Existing Resumes List */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>Uploaded Resumes ({profile?.resumes?.length || 0})</h3>
        {profile?.resumes && profile.resumes.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {profile.resumes.map((resItem) => (
              <div
                key={resItem.id}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',

                  alignItems: 'center',
                  background: 'var(--bg-app)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>{resItem.title}</h4>
                    {resItem.isDefault && (
                      <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>DEFAULT</span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '0.2rem 0' }}>
                    Role Tag: {resItem.role || 'General'}
                  </p>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    URL: {resItem.url}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <a href={resItem.url} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    Open <ExternalLink size={12} />
                  </a>
                  <button onClick={() => handleDeleteResume(resItem.id)} className="btn btn-danger btn-sm">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            No resumes added yet. Add your Google Drive or hosted PDF resume above.
          </p>
        )}
      </div>

      {/* Portfolio & Social Links */}
      <div className="card">
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>Online Portfolio & Coding Profiles</h3>
        <div className="grid-3" style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <label className="form-label">GitHub Profile</label>
            <input
              type="url"
              className="form-input"
              placeholder="https://github.com/username"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">LinkedIn Profile</label>
            <input
              type="url"
              className="form-input"
              placeholder="https://linkedin.com/in/username"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Portfolio / Personal Site</label>
            <input
              type="url"
              className="form-input"
              placeholder="https://myportfolio.com"
              value={portfolio}
              onChange={(e) => setPortfolio(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={handleSaveLinks} className="btn btn-primary btn-sm">
            Save Portfolio Links
          </button>
        </div>
      </div>
    </div>
  );
};
