import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LiquidEtherBackground } from '../components/LiquidEtherBackground';
import { AcidSquaresBackground } from '../components/AcidSquaresBackground';
import { LightfallBackground } from '../components/LightfallBackground';
import { Flame, ArrowRight, ShieldCheck, UserCheck, GraduationCap, Shield, UserCog, Briefcase, Search } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, getDashboardRoute } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        navigate(res.redirectUrl || getDashboardRoute());
      } else {
        setError(res.error?.message || 'Invalid email or password.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Authentication failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickTestLogin = (userEmail: string) => {
    setEmail(userEmail);
    setPassword('Password123!');
  };

  return (
    <div className="auth-page">
      {/* Left Brand Panel with Layered React Bits Canvas: Acid Squares + Liquid Ether + Lightfall */}
      <div className="auth-hero-side" style={{ background: '#03071E', position: 'relative', overflow: 'hidden' }}>
        {/* Layer 1: Tech Matrix Grid */}
        <AcidSquaresBackground squareSize={42} gridColor="rgba(255, 255, 255, 0.04)" />
        {/* Layer 2: Lightfall Streaks */}
        <LightfallBackground />
        {/* Layer 3: Morphing Fluid Currents */}
        <LiquidEtherBackground speed={0.006} />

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
              Institutional Placement Management Platform
            </h1>
            <p className="auth-hero-subtitle" style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: '1rem', marginTop: '1rem' }}>
              Enterprise-grade corporate recruitment, student workflow automation, and campus placement governance.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.75)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} color="var(--camflow-amber)" /> Multi-Tenant Security
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <UserCheck size={16} color="var(--camflow-amber)" /> Role-Based Access
            </span>
          </div>
        </div>
      </div>

      {/* Right Form Side */}
      <div className="auth-form-side">
        <div className="auth-card">
          <h2 className="auth-title">Account Sign In</h2>
          <p className="auth-subtitle">Enter your institutional credentials to access your portal</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">
                Email Address <span className="required">*</span>
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="admin@camflow.test"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">
                  Password <span className="required">*</span>
                </label>
                <Link to="/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', textDecoration: 'none' }}>
                  Forgot Password?
                </Link>
              </div>
              <input
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In to Portal'} <ArrowRight size={16} />
            </button>
          </form>

          {/* Quick Test Login Accounts */}
          <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Quick Demo Login Accounts
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.6rem' }}>
              <button onClick={() => handleQuickTestLogin('admin@camflow.test')} className="btn btn-secondary btn-sm">
                <Shield size={14} /> Org Admin
              </button>
              <button onClick={() => handleQuickTestLogin('student@camflow.test')} className="btn btn-secondary btn-sm">
                <GraduationCap size={14} /> Student
              </button>
              <button onClick={() => handleQuickTestLogin('manager@camflow.test')} className="btn btn-secondary btn-sm">
                <UserCog size={14} /> Manager
              </button>
              <button onClick={() => handleQuickTestLogin('member@camflow.test')} className="btn btn-secondary btn-sm">
                <Briefcase size={14} /> Member
              </button>
              <button onClick={() => handleQuickTestLogin('recruiter@camflow.test')} className="btn btn-secondary btn-sm">
                <Search size={14} /> Recruiter
              </button>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Need an account? </span>
            <Link to="/register/student" style={{ color: 'var(--camflow-ochre)', fontWeight: 600, textDecoration: 'none' }}>
              Register as Student
            </Link>
            <span style={{ margin: '0 0.5rem', color: 'var(--text-muted)' }}>|</span>
            <Link to="/register/recruiter" style={{ color: 'var(--camflow-autumn)', fontWeight: 600, textDecoration: 'none' }}>
              Recruiter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
