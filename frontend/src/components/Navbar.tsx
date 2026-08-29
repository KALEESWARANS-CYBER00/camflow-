import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, LogOut, User as UserIcon, Building2 } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout, completion, getDashboardRoute } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <Link to={user ? getDashboardRoute() : '/login'} className="navbar-brand">
        <div className="logo-icon">
          <ShieldCheck size={24} color="#ffffff" />
        </div>
        <span>CamFlow</span>
      </Link>

      {user && (
        <ul className="navbar-nav">
          {completion && (
            <li>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Profile:</span>
                <span style={{ 
                  fontWeight: 700, 
                  color: completion.percentage === 100 ? '#34d399' : '#fcd34d' 
                }}>
                  {completion.percentage}%
                </span>
              </div>
            </li>
          )}

          <li>
            <div className="user-badge">
              <UserIcon size={16} color="var(--text-secondary)" />
              <span>{user.email}</span>
              <span className={`role-tag ${user.role.toLowerCase()}`}>
                {user.role.replace('_', ' ')}
              </span>
            </div>
          </li>

          <li>
            <button onClick={handleLogout} className="btn btn-secondary btn-sm">
              <LogOut size={16} />
              Logout
            </button>
          </li>
        </ul>
      )}
    </header>
  );
};
