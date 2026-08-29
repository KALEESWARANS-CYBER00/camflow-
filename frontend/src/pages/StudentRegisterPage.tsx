import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../services/api';
import { LightfallBackground } from '../components/LightfallBackground';
import { Flame, ArrowRight, GraduationCap } from 'lucide-react';

export const StudentRegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [campusId, setCampusId] = useState('Rathinam Tech Zone Campus');
  const [organizationId, setOrganizationId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(false);

    try {
      setLoading(true);
      const res = await authApi.registerStudent({
        name,
        email,
        password,
        rollNumber,
        campusId,
        organizationId: organizationId || undefined,
        role: 'STUDENT',
      });


      if (res.success) {
        navigate('/login', { state: { message: 'Registration successful! Please sign in.' } });
      } else {
        setError(res.error?.message || 'Registration failed.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Registration failed. Check details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero-side" style={{ background: '#03071E', position: 'relative', overflow: 'hidden' }}>
        {/* Only Lightfall Background on Registration Page */}
        <LightfallBackground />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
          <div className="auth-hero-brand">
            <div className="auth-hero-logo" style={{ background: 'var(--camflow-orange)', color: '#03071E' }}>
              <Flame size={28} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff' }}>CamFlow</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--camflow-amber)' }}>Rathinam Global Deemed to be University</p>
            </div>
          </div>

          <div style={{ margin: '3rem 0' }}>
            <h1 className="auth-hero-title" style={{ fontSize: '2.4rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.2 }}>
              Student Self-Registration
            </h1>
            <p className="auth-hero-subtitle" style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '1rem', marginTop: '1rem' }}>
              Create your candidate account to complete academic profiling, upload resume credentials, and participate in campus recruitment drives.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.75)' }}>
            <GraduationCap size={18} color="var(--camflow-amber)" /> Standard Roll-Number Based Candidate Verification
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <h2 className="auth-title">Student Registration</h2>
          <p className="auth-subtitle">Enter your institutional credentials</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label">
                Full Name <span className="required">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">

              <label className="form-label">
                Institutional Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="student@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Roll / Register Number <span className="required">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="CS2026001"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Password <span className="required">*</span>
              </label>
              <input
                type="password"
                className="form-input"
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Campus Name <span className="required">*</span>
              </label>
              <select
                className="form-select"
                value={campusId}
                onChange={(e) => setCampusId(e.target.value)}
                required
              >
                <option value="Rathinam Tech Zone Campus">Rathinam Tech Zone Campus</option>
                <option value="Rathinam Main Campus">Rathinam Main Campus</option>
                <option value="Rathinam City Campus">Rathinam City Campus</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Organization Code (Optional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Default institution assigned if blank"
                value={organizationId}
                onChange={(e) => setOrganizationId(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Creating Account...' : 'Register Student Account'} <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Already have an account? </span>
            <Link to="/login" style={{ color: 'var(--camflow-ochre)', fontWeight: 600, textDecoration: 'none' }}>
              Sign In Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
