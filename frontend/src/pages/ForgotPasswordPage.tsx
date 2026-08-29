import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../services/api';
import { Flame, ArrowLeft, Mail } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const res = await authApi.forgotPassword(email);
      if (res.success) {
        setMessage('Password reset token generated! In production, check your email. (Dev Token: check console or proceed to reset)');
      } else {
        setError(res.error?.message || 'Failed to request reset.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to request password reset.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-hero-side">
        <div className="auth-hero-brand">
          <div className="auth-hero-logo">
            <Flame size={28} color="#03071E" fill="#FAA307" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>CamFlow</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--camflow-amber)' }}>Account Security</p>
          </div>
        </div>

        <div style={{ margin: '3rem 0' }}>
          <h1 className="auth-hero-title">Reset Your Credentials</h1>
          <p className="auth-hero-subtitle">
            Secure self-service password recovery for students, recruiters, and placement officers.
          </p>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="auth-card">
          <h2 className="auth-title">Forgot Password</h2>
          <p className="auth-subtitle">Enter your registered email address</p>

          {error && <div className="alert alert-error">{error}</div>}
          {message && <div className="alert alert-success">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address <span className="required">*</span></label>
              <input
                type="email"
                className="form-input"
                placeholder="user@camflow.test"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1rem' }} disabled={loading}>
              {loading ? 'Sending Request...' : 'Send Password Reset Link'}
            </button>
          </form>

          <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem' }}>
            <Link to="/reset-password" style={{ color: 'var(--camflow-ochre)', fontWeight: 600, textDecoration: 'none' }}>
              Already have a Reset Token? Reset Here ↗
            </Link>
          </div>

          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <Link to="/login" className="btn btn-secondary btn-sm">
              <ArrowLeft size={16} /> Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
