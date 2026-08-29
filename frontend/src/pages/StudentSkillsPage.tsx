import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi } from '../services/api';
import { Code, Plus, X, Save, CheckCircle2 } from 'lucide-react';

export const StudentSkillsPage: React.FC = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    studentApi.getSkills().then((res) => {
      if (res.success && res.data) setSkills(res.data);
      setLoading(false);
    }).catch((err) => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (trimmed && !skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSkills([...skills, trimmed]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSave = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const res = await studentApi.updateSkills(skills);
      if (res.success) {
        setMsg({ type: 'success', text: 'Skills updated successfully in your student profile.' });
      } else {
        setMsg({ type: 'error', text: res.error?.message || 'Failed to save skills.' });
      }
    } catch (err: any) {
      setMsg({ type: 'error', text: err.response?.data?.error?.message || 'Error updating skills.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading technical skills profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Code color="var(--camflow-ochre)" size={24} /> Technical Skills & Competencies
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Verified technical skills used for ATS resume screening and recruiter matching.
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

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>Add Technical Skill</h3>
        <form onSubmit={handleAddSkill} style={{ display: 'flex', gap: '0.75rem' }}>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Java, Python, Spring Boot, React, MongoDB, SQL, AWS..."
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-primary" disabled={!newSkill.trim()}>
            <Plus size={16} /> Add Skill
          </button>
        </form>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 className="card-title">Your Skills List ({skills.length})</h3>
          <button onClick={handleSave} className="btn btn-primary btn-sm" disabled={saving}>
            <Save size={14} /> {saving ? 'Saving...' : 'Save Skills'}
          </button>
        </div>

        {skills.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', padding: '0.5rem 0' }}>
            {skills.map((skill) => (
              <span
                key={skill}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.5rem 0.85rem',
                  background: 'rgba(232, 93, 4, 0.1)',
                  color: 'var(--camflow-ochre)',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  border: '1px solid rgba(232, 93, 4, 0.2)',
                }}
              >
                {skill}
                <button
                  onClick={() => handleRemoveSkill(skill)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--camflow-brick)', display: 'flex' }}
                  title="Remove Skill"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', padding: '1rem 0' }}>
            No technical skills added yet. Add programming languages, frameworks, and tools above.
          </p>
        )}
      </div>
    </div>
  );
};
