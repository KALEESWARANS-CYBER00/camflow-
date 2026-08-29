import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orgAdminApi, orgApi } from '../services/api';
import { AdminDashboardData, Organization, NotificationItem, PlacementDrive } from '../types';
import {
  Building2,
  Users,
  Layers,
  UserPlus,
  Clock,
  ShieldCheck,
  FileSpreadsheet,
  Building,
  BriefcaseBusiness,
  CalendarCheck,
  BarChart3,
  Bell,
  CheckCircle,
  TrendingUp,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.organizationId) {
      Promise.all([
        orgAdminApi.getDashboard(),
        orgApi.getOrg(user.organizationId),
        orgAdminApi.getNotifications(),
        orgAdminApi.getDrives(),
      ]).then(([dashRes, orgRes, notifRes, driveRes]) => {
        if (dashRes.success && dashRes.data) setData(dashRes.data);
        if (orgRes.success && orgRes.data) setOrganization(orgRes.data);
        if (notifRes.success && notifRes.data) setNotifications(notifRes.data);
        if (driveRes.success && driveRes.data) setDrives(driveRes.data);
        setLoading(false);
      });
    }
  }, [user]);

  if (loading) {
    return (
      <div className="page-wrapper" style={{ padding: '2rem', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading Enterprise Org Admin Dashboard...</p>
      </div>
    );
  }

  const placementRate =
    data && data.totalStudents > 0
      ? Math.round((data.placedStudents / data.totalStudents) * 100)
      : 0;

  return (
    <div className="page-wrapper">
      {/* SaaS Dashboard Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--camflow-ochre)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              RGU Campus · Organization Administration
            </span>
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Institutional Placement Console
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link to="/org-admin/student-import" className="btn btn-secondary btn-sm">
            <FileSpreadsheet size={16} /> Import Excel
          </Link>
          <Link to="/org-admin/access-requests" className="btn btn-secondary btn-sm">
            <UserPlus size={16} /> Access Requests ({data?.pendingAccessRequests || 0})
          </Link>
          <Link to="/org-admin/drives" className="btn btn-primary btn-sm">
            <CalendarCheck size={16} /> Placement Drives
          </Link>
        </div>
      </div>

      {/* KPI Metric Summary Strip */}
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <div className="card" style={{ padding: '1.1rem' }}>
          <span style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>STUDENT POPULATION</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{data?.totalStudents || 0}</h3>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Placed: <strong style={{ color: '#059669' }}>{data?.placedStudents || 0}</strong> · Unplaced: <strong style={{ color: '#dc2626' }}>{data?.yetToBePlacedStudents || 0}</strong>
          </div>
        </div>

        <div className="card" style={{ padding: '1.1rem' }}>
          <span style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>PLACEMENT STAFF</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{(data?.totalManagers || 0) + (data?.totalMembers || 0)}</h3>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Managers: <strong>{data?.totalManagers || 0}</strong> · Members: <strong>{data?.totalMembers || 0}</strong>
          </div>
        </div>

        <div className="card" style={{ padding: '1.1rem' }}>
          <span style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>CORPORATE PARTNERS</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{data?.totalCompanies || 0}</h3>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Active Jobs: <strong>{data?.totalJobs || 0}</strong>
          </div>
        </div>

        <div className="card" style={{ padding: '1.1rem' }}>
          <span style={{ fontSize: '0.725rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>PLACEMENT RATE</span>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ochre)', marginTop: '0.2rem' }}>{placementRate}%</h3>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Total Drives: <strong>{data?.totalDrives || 0}</strong>
          </div>
        </div>
      </div>

      {/* Analytics & Pipeline Overview */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
              <TrendingUp size={18} color="var(--camflow-ochre)" /> Placement Analytics Summary
            </h3>
            <Link to="/org-admin/reports" style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', textDecoration: 'none', fontWeight: 600 }}>Detailed Reports ↗</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                <span>Institutional Placement Conversion</span>
                <span>{placementRate}%</span>
              </div>
              <div style={{ width: '100%', height: '10px', background: '#e5e7eb', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ width: `${placementRate}%`, height: '100%', background: 'var(--camflow-orange)' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginTop: '0.5rem' }}>
              <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>REGISTERED</span>
                <p style={{ fontSize: '1.2rem', fontWeight: 800 }}>{data?.totalStudents || 0}</p>
              </div>
              <div style={{ background: 'rgba(5, 150, 105, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: '#059669' }}>PLACED</span>
                <p style={{ fontSize: '1.2rem', fontWeight: 800, color: '#059669' }}>{data?.placedStudents || 0}</p>
              </div>
              <div style={{ background: 'rgba(220, 38, 38, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: '#dc2626' }}>UNPLACED</span>
                <p style={{ fontSize: '1.2rem', fontWeight: 800, color: '#dc2626' }}>{data?.yetToBePlacedStudents || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Drives Summary */}
        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
              <CalendarCheck size={18} color="var(--camflow-ochre)" /> Placement Drives Schedule
            </h3>
            <Link to="/org-admin/drives" style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', textDecoration: 'none', fontWeight: 600 }}>Manage Drives</Link>
          </div>

          {drives.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No placement drives currently scheduled.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {drives.slice(0, 4).map((d) => (
                <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0.75rem', background: '#f9fafb', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div>
                    <strong style={{ fontSize: '0.875rem', color: 'var(--camflow-ink)' }}>{d.companyName}</strong>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', display: 'block' }}>{d.jobTitle}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={`status-badge ${d.status.toLowerCase()}`}>{d.status}</span>
                    <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.2rem' }}>{new Date(d.driveDate).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Audit Log & Notifications Grid */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
              <Clock size={18} /> Audit Trail Log
            </h3>
            <Link to="/org-admin/audit-logs" style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', textDecoration: 'none', fontWeight: 600 }}>View All</Link>
          </div>

          {!data?.recentActivity || data.recentActivity.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No recent audit events.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {data.recentActivity.slice(0, 5).map((log) => (
                <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', background: '#f9fafb', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '0.8rem' }}>
                  <div>
                    <strong style={{ color: 'var(--camflow-oxblood)' }}>{log.action}</strong>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{log.details}</p>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
              <Bell size={18} /> Notifications
            </h3>
          </div>

          {notifications.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>No new notifications.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {notifications.slice(0, 5).map((n) => (
                <div key={n.id} style={{ padding: '0.5rem 0.75rem', background: n.read ? '#ffffff' : 'rgba(250, 163, 7, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', borderLeft: n.read ? '1px solid var(--border-color)' : '3px solid var(--camflow-orange)', fontSize: '0.8rem' }}>
                  <strong style={{ color: 'var(--camflow-ink)' }}>{n.title}</strong>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{n.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
