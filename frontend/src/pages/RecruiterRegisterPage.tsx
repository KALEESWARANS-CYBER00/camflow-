import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../services/api';
import { LightfallBackground } from '../components/LightfallBackground';
import { Flame, ArrowRight, Briefcase } from 'lucide-react';

export const RecruiterRegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');
  const [designation, setDesignation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authApi.registerRecruiter({
        email,
        password,
        company,
        designation,
      });

      if (res.success) {
        navigate('/login', { state: { message: 'Recruiter account registered! Please sign in.' } });
      } else {
        setError(res.error?.message || 'Registration failed.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero-side" style={{ background: '#03071E', position: 'relative', overflow: 'hidden' }}>
        {/* Only Lightfall Background on Recruiter Registration Page */}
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
              Connect with Top Tier Institutional Talent
            </h1>
            <p className="auth-hero-subtitle" style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '1rem', marginTop: '1rem' }}>
              Register your corporate recruiting handle to conduct campus recruitment drives and engage verified student candidates.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.75)' }}>
            <Briefcase size={18} color="var(--camflow-amber)" /> Verified Corporate Talent Acquisition Account
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <h2 className="auth-title">Recruiter Registration</h2>
          <p className="auth-subtitle">Create corporate recruitment handle</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label">
                Corporate Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="recruiter@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Company Name <span className="required">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Acme Corp / Tech Innovations"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Designation <span className="required">*</span>
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Talent Acquisition Manager"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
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

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Registering...' : 'Register Corporate Recruiter'} <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Already registered? </span>
            <Link to="/login" style={{ color: 'var(--camflow-ochre)', fontWeight: 600, textDecoration: 'none' }}>
              Sign In Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
