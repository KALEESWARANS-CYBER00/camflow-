import React, { useEffect, useState } from 'react';
import { auditApi } from '../services/api';
import { NotificationItem } from '../types';
import { Bell, BellOff, CheckCheck, RefreshCw, AlertCircle } from 'lucide-react';
import api from '../services/api';

const CATEGORY_STYLE: Record<string, { bg: string; color: string }> = {
  SYSTEM:          { bg: 'rgba(100,116,139,0.12)', color: '#64748b' },
  PLACEMENT:       { bg: 'rgba(16,185,129,0.12)',  color: '#10b981' },
  APPROVALS:       { bg: 'rgba(250,163,7,0.12)',   color: '#d97706' },
  JOB_FORWARDED:   { bg: 'rgba(232,93,4,0.12)',    color: '#E85D04' },
  DRIVE_COMPLETED: { bg: 'rgba(157,2,8,0.12)',     color: '#9D0208' },
};

export const MemberNotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState('');
  const [marking, setMarking]             = useState(false);

  const load = async () => {
    setLoading(true); setError('');
    try {
      const res = await api.get<{ success: boolean; data: NotificationItem[] }>('/student/notifications');
      if (res.data?.success && res.data.data) setNotifications(res.data.data);
      else setError('Failed to load notifications.');
    } catch {
      setError('Failed to load notifications.');
    }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id: string) => {
    try {
      await api.put(`/student/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch { /* silent */ }
  };

  const markAllRead = async () => {
    setMarking(true);
    const unread = notifications.filter(n => !n.read);
    await Promise.allSettled(unread.map(n => api.put(`/student/notifications/${n.id}/read`)));
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setMarking(false);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
            <Bell size={22} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Notifications</h1>
            {unreadCount > 0 && (
              <span style={{ background: 'var(--camflow-autumn)', color: '#fff', fontSize: '0.72rem', fontWeight: 800, padding: '0.15rem 0.55rem', borderRadius: '999px' }}>
                {unreadCount} new
              </span>
            )}
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            System alerts, job updates, and placement notifications
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button className="btn btn-secondary" onClick={load} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <RefreshCw size={15} /> Refresh
          </button>
          {unreadCount > 0 && (
            <button className="btn btn-primary" onClick={markAllRead} disabled={marking} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <CheckCheck size={15} /> {marking ? 'Marking...' : 'Mark All Read'}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', marginBottom: '1rem', borderLeft: '4px solid var(--camflow-oxblood)' }}>
          <AlertCircle size={20} color="var(--camflow-oxblood)" />
          <span style={{ flex: 1, fontSize: '0.9rem' }}>{error}</span>
          <button className="btn btn-secondary btn-sm" onClick={load}><RefreshCw size={14} /></button>
        </div>
      )}

      {loading ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ width: '36px', height: '36px', border: '3px solid var(--border-color)', borderTopColor: 'var(--camflow-autumn)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
          Loading notifications...
        </div>
      ) : notifications.length === 0 ? (
        <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <BellOff size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.4 }} />
          <h3 style={{ color: 'var(--camflow-ink)', marginBottom: '0.5rem' }}>No notifications</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>You're all caught up. New alerts will appear here.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {notifications.map(n => {
            const cat = CATEGORY_STYLE[n.category] || CATEGORY_STYLE.SYSTEM;
            const time = n.createdAt ? new Date(n.createdAt).toLocaleString() : '';
            return (
              <div
                key={n.id}
                className="card"
                onClick={() => !n.read && markRead(n.id)}
                style={{
                  display: 'flex', gap: '1rem', alignItems: 'flex-start', cursor: n.read ? 'default' : 'pointer',
                  borderLeft: n.read ? '3px solid transparent' : '3px solid var(--camflow-autumn)',
                  background: n.read ? undefined : 'rgba(232,93,4,0.04)',
                  transition: 'background 0.2s',
                }}
              >
                <div style={{ padding: '0.5rem', background: cat.bg, borderRadius: '10px', color: cat.color, flexShrink: 0 }}>
                  <Bell size={16} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.2rem' }}>
                    <span style={{ fontWeight: n.read ? 600 : 800, fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>{n.title}</span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', flexShrink: 0 }}>{time}</span>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>{n.message}</p>
                  <div style={{ marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ background: cat.bg, color: cat.color, padding: '0.15rem 0.5rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700 }}>
                      {n.category.replace('_', ' ')}
                    </span>
                    {!n.read && <span style={{ fontSize: '0.7rem', color: 'var(--camflow-autumn)', fontWeight: 600 }}>Click to mark read</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
