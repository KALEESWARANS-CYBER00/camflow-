import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { auditApi } from '../services/api';
import { AuditLog } from '../types';
import { ShieldCheck, Search, Clock } from 'lucide-react';

export const AuditLogPage: React.FC = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (user?.organizationId) {
      auditApi.getOrgAuditLogs(user.organizationId).then((res) => {
        if (res.success && res.data) setLogs(res.data);
        setLoading(false);
      });
    }
  }, [user]);

  const filtered = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.actorEmail.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Institutional System Audit Logs
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Immutable security audit trail of administrative, user, and placement actions across Rathinam Global Deemed to be University
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)', width: '280px' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search action, user, or details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)', padding: '1rem', textAlign: 'center' }}>Loading system audit trail...</p>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <ShieldCheck size={42} color="var(--camflow-orange)" style={{ margin: '0 auto 0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>No Audit Logs Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No recorded events match your search query.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Action Event</th>
                  <th>Actor Email</th>
                  <th>Resource Type</th>
                  <th>Details & Description</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr key={l.id}>
                    <td><strong style={{ color: 'var(--camflow-oxblood)' }}>{l.action}</strong></td>
                    <td>{l.actorEmail}</td>
                    <td><span style={{ background: '#f3f4f6', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-md)', fontSize: '0.75rem', fontWeight: 600 }}>{l.resourceType}</span></td>
                    <td>{l.details}</td>
                    <td>{new Date(l.timestamp).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
