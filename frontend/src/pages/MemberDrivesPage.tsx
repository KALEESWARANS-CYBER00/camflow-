import React, { useEffect, useState } from 'react';
import { memberApi } from '../services/api';
import { PlacementDrive } from '../types';
import { CalendarDays, Building, MapPin, Users, AlertCircle, RefreshCw } from 'lucide-react';

const STATUS_STYLE: Record<string, { bg: string; color: string; label: string }> = {
  SCHEDULED:       { bg: 'rgba(250,163,7,0.15)',  color: '#d97706', label: 'Scheduled' },
  IN_PROGRESS:     { bg: 'rgba(232,93,4,0.15)',   color: '#E85D04', label: 'In Progress' },
  DRIVE_COMPLETED: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', label: 'Completed' },
  CANCELLED:       { bg: 'rgba(157,2,8,0.15)',    color: '#9D0208', label: 'Cancelled' },
};

export const MemberDrivesPage: React.FC = () => {
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL');

  const load = async () => {
    setLoading(true); setError('');
    const res = await memberApi.getDrives().catch(() => null);
    if (res?.success && res.data) setDrives(res.data);
    else setError('Failed to load placement drives.');
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === 'ALL' ? drives : drives.filter(d => d.status === filter);

  const today = new Date().toDateString();
  const upcoming  = drives.filter(d => d.status === 'SCHEDULED').length;
  const active    = drives.filter(d => d.status === 'IN_PROGRESS').length;
  const completed = drives.filter(d => d.status === 'DRIVE_COMPLETED').length;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
          <CalendarDays size={22} color="var(--camflow-autumn)" />
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Placement Drives</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
          Track all scheduled and completed campus recruitment drives
        </p>
      </div>

      {/* Summary Row */}
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Drives',  value: drives.length,  color: 'var(--camflow-autumn)' },
          { label: 'Upcoming',      value: upcoming,        color: '#d97706' },
          { label: 'In Progress',   value: active,          color: '#E85D04' },
          { label: 'Completed',     value: completed,       color: '#10b981' },
        ].map(m => (
          <div key={m.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.15rem' }}>{m.label}</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: m.color }}>{loading ? '—' : m.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {['ALL', 'SCHEDULED', 'IN_PROGRESS', 'DRIVE_COMPLETED', 'CANCELLED'].map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            style={{
              padding: '0.4rem 1rem', borderRadius: '999px', border: 'none', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600,
              background: filter === s ? 'var(--camflow-autumn)' : 'var(--bg-elevated)',
              color: filter === s ? '#fff' : 'var(--text-secondary)',
              transition: 'all 0.15s',
            }}
          >
            {s === 'ALL' ? 'All' : (STATUS_STYLE[s]?.label || s)}
          </button>
        ))}
      </div>

      {error && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', marginBottom: '1rem', borderLeft: '4px solid var(--camflow-oxblood)' }}>
          <AlertCircle size={20} color="var(--camflow-oxblood)" />
          <span style={{ flex: 1, fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>{error}</span>
          <button className="btn btn-secondary btn-sm" onClick={load}><RefreshCw size={14} /> Retry</button>
        </div>
      )}

      {loading ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ width: '36px', height: '36px', border: '3px solid var(--border-color)', borderTopColor: 'var(--camflow-autumn)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
          Loading drives...
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <CalendarDays size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.4 }} />
          <h3 style={{ color: 'var(--camflow-ink)', marginBottom: '0.5rem' }}>No drives found</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {filter !== 'ALL' ? 'No drives match the selected status.' : 'No placement drives have been scheduled for your organization yet.'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filtered.map(drive => {
            const badge = STATUS_STYLE[drive.status] || STATUS_STYLE.SCHEDULED;
            const driveDate = drive.driveDate ? new Date(drive.driveDate) : null;
            const isToday = driveDate?.toDateString() === today;
            return (
              <div key={drive.id} className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                {/* Date badge */}
                <div style={{ minWidth: '60px', textAlign: 'center', padding: '0.6rem 0.75rem', background: isToday ? 'rgba(232,93,4,0.12)' : 'var(--bg-elevated)', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                  {driveDate ? (
                    <>
                      <div style={{ fontSize: '0.7rem', fontWeight: 700, color: isToday ? 'var(--camflow-autumn)' : 'var(--text-muted)', textTransform: 'uppercase' }}>
                        {driveDate.toLocaleString('default', { month: 'short' })}
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: isToday ? 'var(--camflow-autumn)' : 'var(--camflow-ink)', lineHeight: 1 }}>
                        {driveDate.getDate()}
                      </div>
                    </>
                  ) : <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>TBD</span>}
                </div>

                {/* Details */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--camflow-ink)', margin: 0 }}>{drive.jobTitle}</h3>
                    <span style={{ background: badge.bg, color: badge.color, padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700 }}>
                      {badge.label}
                    </span>
                    {isToday && <span style={{ background: 'rgba(232,93,4,0.15)', color: 'var(--camflow-autumn)', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700 }}>TODAY</span>}
                  </div>
                  <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                      <Building size={13} /> {drive.companyName}
                    </span>
                    {drive.venue && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                        <MapPin size={13} /> {drive.venue}
                      </span>
                    )}
                    {drive.totalApplicants != null && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                        <Users size={13} /> {drive.totalApplicants} applicants
                      </span>
                    )}
                  </div>
                </div>

                {/* Stats */}
                {drive.status === 'DRIVE_COMPLETED' && (
                  <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                    {[
                      { label: 'Shortlisted', value: drive.shortlistedCount },
                      { label: 'Selected',    value: drive.selectedCount },
                      { label: 'Placed',      value: drive.placedCount },
                    ].map(s => (
                      <div key={s.label} style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>{s.value ?? '—'}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
