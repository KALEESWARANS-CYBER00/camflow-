import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { PlacementDrive } from '../types';
import { CalendarCheck, MapPin, Clock, Building } from 'lucide-react';

export const RecruiterDrivesPage: React.FC = () => {
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recruiterApi.getDrives()
      .then((res) => {
        if (res.success && res.data) {
          setDrives(res.data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Corporate Drives...</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Campus Placement Drives</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Authorized On-Campus & Virtual Hiring Events</p>
      </div>

      {drives.length === 0 ? (
        <div className="card empty-state">No scheduled placement drives found for your organization</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.2rem' }}>
          {drives.map((d) => (
            <div key={d.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{d.jobTitle || 'Placement Drive'}</h3>
                    <div style={{ fontSize: '0.85rem', color: 'var(--camflow-autumn)', fontWeight: 600, marginTop: '0.2rem' }}>
                      {d.companyName || 'Associated Enterprise'}
                    </div>
                  </div>
                  <span className="badge badge-primary">{d.status || 'SCHEDULED'}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <CalendarCheck size={14} /> Date: {d.driveDate ? new Date(d.driveDate).toLocaleDateString() : 'TBD'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={14} /> Venue: {d.venue || 'Main Auditorium / Online'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Clock size={14} /> Time: {d.startTime || '09:00 AM'} - {d.endTime || '05:00 PM'}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '0.8rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span>Applicants: <strong>{d.totalApplicants ?? 0}</strong></span>
                <span>Shortlisted: <strong>{d.shortlistedCount ?? 0}</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
