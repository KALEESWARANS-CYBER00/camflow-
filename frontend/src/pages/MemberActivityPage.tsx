import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { auditApi } from '../services/api';
import { AuditLog } from '../types';
import { Activity, Clock } from 'lucide-react';

export const MemberActivityPage: React.FC = () => {
  const { user } = useAuth();
  const [activities, setActivities] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    auditApi.getMyLogs().then((res: any) => {
      if (res.success && res.data) {
        setActivities(res.data);
      }
      setLoading(false);
    });
  }, []);

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Activity size={20} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>
              Team Operational Activity Stream
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            Audit log events performed by assigned members in your scope
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {activities.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              No audit logs recorded for assigned team members.
            </div>
          ) : (
            activities.map((log) => (
              <div key={log.id} style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem', alignItems: 'flex-start' }}>
                <div style={{ background: 'rgba(232, 93, 4, 0.08)', padding: '0.5rem', borderRadius: '50%', color: 'var(--camflow-autumn)' }}>
                  <Clock size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>{log.actorEmail}</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                    <span className="role-badge" style={{ fontSize: '0.7rem', marginRight: '0.4rem', background: '#03071E', color: '#ffffff' }}>
                      {log.action}
                    </span>
                    {log.details}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
