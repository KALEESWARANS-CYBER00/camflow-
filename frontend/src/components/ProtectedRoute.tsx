import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { user, token, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading authentication state...</p>
      </div>
    );
  }

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  // Enforce Org Admin approval for STUDENT role
  if (user.role === 'STUDENT' && user.accountStatus !== 'ACTIVE') {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '2rem' }}>
        <div style={{
          background: 'var(--surface-card, #121829)',
          border: '1px solid var(--border-color, rgba(255, 255, 255, 0.1))',
          borderRadius: '16px',
          padding: '3rem',
          maxWidth: '540px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(250, 163, 7, 0.15)',
            color: '#FAA307',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto',
            fontSize: '1.8rem'
          }}>
            ⏳
          </div>
          <h2 style={{ fontSize: '1.75rem', color: '#ffffff', marginBottom: '0.75rem', fontWeight: 700 }}>
            Access Request Pending Approval
          </h2>
          <p style={{ color: 'var(--text-secondary, #94a3b8)', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '1.75rem' }}>
            Your student account (<strong style={{ color: '#ffffff' }}>{user.email}</strong>) has been successfully created. However, full access to the student dashboard requires approval from the institutional <strong>Org Admin</strong>.
          </p>
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            borderLeft: '4px solid #FAA307',
            padding: '1rem',
            textAlign: 'left',
            borderRadius: '4px',
            fontSize: '0.85rem',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: '2rem'
          }}>
            <strong>Next Steps:</strong>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '0.5rem', marginBottom: 0 }}>
              <li>The placement cell / Org Admin will review your institutional details.</li>
              <li>Once approved, log in again to access placement drives, jobs, and application tracking.</li>
            </ul>
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => {
              localStorage.removeItem('camflow_token');
              window.location.href = '/login';
            }}
            style={{ padding: '0.75rem 2rem', fontWeight: 600 }}
          >
            Sign Out / Switch Account
          </button>
        </div>
      </div>
    );
  }

  return <Outlet />;

};
