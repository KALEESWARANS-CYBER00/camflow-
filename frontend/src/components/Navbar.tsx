import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Flame, LogOut, User as UserIcon, Shield, ChevronDown, Building, Mail, CheckCircle } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout, getProfileRoute } = useAuth();
  const navigate = useNavigate();
  const [popoverOpen, setPopoverOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="navbar-logo">
          <Flame size={22} color="#03071E" fill="#FAA307" />
        </div>
        <span>CamFlow</span>
      </Link>

      {user && (
        <div className="navbar-nav" style={{ position: 'relative' }} ref={popoverRef}>
          <div
            onClick={() => setPopoverOpen(!popoverOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.65rem',
              padding: '0.35rem 0.75rem',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 255, 255, 0.08)',
              cursor: 'pointer',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              userSelect: 'none',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--camflow-orange)',
                color: 'var(--camflow-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.85rem',
              }}
            >
              {user.email.charAt(0).toUpperCase()}
            </div>
            <div style={{ textTransform: 'none', textAlign: 'left' }}>
              <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#ffffff', lineHeight: 1.2 }}>{user.email.split('@')[0]}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--camflow-amber)', fontWeight: 700 }}>{user.role.replace('_', ' ')}</div>
            </div>
            <ChevronDown size={14} color="rgba(255,255,255,0.7)" />
          </div>

          {/* User Profile Popover */}
          {popoverOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                width: '260px',
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 1000,
                padding: '1rem',
                color: 'var(--camflow-ink)',
              }}
            >
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{user.email.split('@')[0]}</div>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
                  <Mail size={13} color="var(--text-muted)" /> {user.email}
                </div>
                <div style={{ fontSize: '0.725rem', color: 'var(--camflow-ochre)', fontWeight: 700, marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Shield size={12} /> {user.role.replace('_', ' ')}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Link
                  to={getProfileRoute()}
                  onClick={() => setPopoverOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.85rem',
                    color: 'var(--camflow-ink)',
                    textDecoration: 'none',
                    padding: '0.4rem 0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    background: '#f9fafb',
                    fontWeight: 600,
                  }}
                >
                  <UserIcon size={15} /> My Profile Account
                </Link>

                <button
                  onClick={handleLogout}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.85rem',
                    color: 'var(--camflow-brick)',
                    background: 'rgba(208, 0, 0, 0.08)',
                    border: 'none',
                    padding: '0.4rem 0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 600,
                    cursor: 'pointer',
                    width: '100%',
                  }}
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
