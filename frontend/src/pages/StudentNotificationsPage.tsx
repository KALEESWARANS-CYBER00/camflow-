import React, { useEffect, useState } from 'react';
import { studentApi } from '../services/api';
import { NotificationItem } from '../types';
import { Bell, CheckCircle2, Info, Clock, AlertTriangle } from 'lucide-react';

export const StudentNotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadNotifs = async () => {
    try {
      setLoading(true);
      const res = await studentApi.getNotifications();
      if (res.success && res.data) setNotifications(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifs();
  }, []);

  const handleMarkRead = async (id: string) => {
    try {
      await studentApi.markNotificationRead(id);
      setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Bell color="var(--camflow-ochre)" size={24} /> Placement Notifications
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Real-time updates regarding application shortlists, interview calls, and placement announcements.
        </p>
      </div>

      {notifications.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="card"
              style={{
                background: notif.read ? 'var(--bg-app)' : '#fff',
                borderLeft: notif.read ? '4px solid var(--border-color)' : '4px solid var(--camflow-ochre)',
                display: 'flex',
                justifyContent: 'space-between',

                alignItems: 'center',
              }}
            >
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0, color: 'var(--camflow-ink)' }}>{notif.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0.25rem 0' }}>{notif.message}</p>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {new Date(notif.createdAt).toLocaleString()}
                </span>
              </div>
              {!notif.read && (
                <button onClick={() => handleMarkRead(notif.id)} className="btn btn-secondary btn-sm">
                  Mark Read
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
          <Bell size={36} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>No New Notifications</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            System and placement drive updates will appear here in real time.
          </p>
        </div>
      )}
    </div>
  );
};
