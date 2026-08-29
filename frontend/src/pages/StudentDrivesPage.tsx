import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi } from '../services/api';
import { PlacementDrive } from '../types';
import { CalendarCheck, Building, MapPin, Calendar, ArrowRight } from 'lucide-react';

export const StudentDrivesPage: React.FC = () => {
  const navigate = useNavigate();
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    studentApi.getDrives().then((res) => {
      if (res.success && res.data) setDrives(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading campus placement drives...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CalendarCheck color="var(--camflow-ochre)" size={24} /> Campus Placement Drives
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Official recruitment drives hosted by RGU Placement Cell for graduating batches.
          </p>
        </div>
        <button onClick={() => navigate('/student/jobs')} className="btn btn-primary btn-sm">
          View Active Jobs
        </button>
      </div>

      {drives.length > 0 ? (
        <div className="grid-2">
          {drives.map((drive) => (
            <div key={drive.id} className="card" style={{ borderLeft: '4px solid var(--camflow-autumn)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{drive.jobTitle || 'Placement Drive'}</h3>
                  <p style={{ color: 'var(--camflow-ochre)', fontWeight: 600, fontSize: '0.85rem' }}>
                    <Building size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {drive.companyName}
                  </p>
                </div>
                <span className={`badge ${drive.status === 'IN_PROGRESS' || drive.status === 'SCHEDULED' ? 'badge-success' : drive.status === 'DRIVE_COMPLETED' ? 'badge-info' : 'badge-warning'}`}>
                  {drive.status}
                </span>
              </div>

              <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-app)', fontSize: '0.8rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Drive Date:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>
                    {drive.driveDate ? new Date(drive.driveDate).toLocaleDateString() : 'To be announced'}
                  </strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Venue:</span>
                  <strong style={{ display: 'block', color: 'var(--camflow-ochre)' }}>{drive.venue || 'Main Auditorium'}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Total Applicants:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{drive.totalApplicants || 0}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Offers Issued:</span>
                  <strong style={{ display: 'block', color: '#16a34a' }}>{drive.offersCount || drive.placedCount || 0}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={() => navigate('/student/jobs')} className="btn btn-primary btn-sm">
                  View Job Posting <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
          <CalendarCheck size={36} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>No Active Campus Drives Scheduled</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Placement drives organized by campus managers will appear here.
          </p>
          <button onClick={() => navigate('/student/jobs')} className="btn btn-primary">
            Explore Campus Job Postings
          </button>
        </div>
      )}
    </div>
  );
};
