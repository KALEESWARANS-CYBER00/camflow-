import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userApi, auditApi, orgApi } from '../services/api';
import { User, AuditLog, Organization } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { ShieldCheck, Building2, Users, FileCheck2, Activity, UserPlus, Clock } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.organizationId) {
      Promise.all([
        userApi.getUsersByOrg(user.organizationId),
        auditApi.getOrgAuditLogs(user.organizationId),
        orgApi.getOrg(user.organizationId),
      ]).then(([usersRes, auditRes, orgRes]) => {
        if (usersRes.success && usersRes.data) setUsers(usersRes.data);
        if (auditRes.success && auditRes.data) setAuditLogs(auditRes.data);
        if (orgRes.success && orgRes.data) setOrganization(orgRes.data);
        setLoading(false);
      });
    }
  }, [user]);

  const managersCount = users.filter((u) => u.role === 'ORG_MANAGER').length;
  const membersCount = users.filter((u) => u.role === 'ORG_MEMBER').length;
  const studentsCount = users.filter((u) => u.role === 'STUDENT').length;

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>
            Organization Admin Dashboard 🏛️
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            {organization?.collegeName || 'Institutional Placement Management'}
          </p>
        </div>
        <Link to="/org-admin/users" className="btn btn-primary">
          <UserPlus size={18} />
          Manage Users & Roles
        </Link>
      </div>

      <ProfileCompletionCard editLink="/org-admin/profile/edit" />

      {/* Metrics Cards */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(59, 130, 246, 0.15)', borderRadius: 'var(--radius-md)', color: '#60a5fa' }}>
              <Building2 size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Institution Name</span>
              <h3 style={{ fontSize: '1.1rem' }}>{organization?.collegeName || 'ABC University'}</h3>
            </div>
          </div>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Campus: {organization?.campusName || 'Main Campus'}
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(245, 158, 11, 0.15)', borderRadius: 'var(--radius-md)', color: '#fcd34d' }}>
              <Users size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placement Officers & Staff</span>
              <h3 style={{ fontSize: '1.2rem', color: '#fcd34d' }}>
                {managersCount} Managers | {membersCount} Members
              </h3>
            </div>
          </div>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Total Registered Students: {studentsCount}
          </p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ padding: '0.6rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: 'var(--radius-md)', color: '#34d399' }}>
              <Activity size={22} />
            </div>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tenant Status</span>
              <h3 style={{ fontSize: '1.1rem', color: '#34d399' }}>Active & Isolated</h3>
            </div>
          </div>
          <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            Strict Multi-Tenancy Enforced
          </p>
        </div>
      </div>

      {/* Organization Audit Trail */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={18} /> Organization Audit Log
          </h3>
        </div>

        {auditLogs.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No audit events recorded yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {auditLogs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                }}
              >
                <div>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: '#60a5fa' }}>{log.action}</span>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{log.details}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.actorEmail}</span>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(log.timestamp).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
