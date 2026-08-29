import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi } from '../services/api';
import { PlacementStatusData } from '../types';
import { ShieldCheck, Award, CheckCircle2, Clock, Building, ArrowRight, FileCheck } from 'lucide-react';

export const StudentPlacementStatusPage: React.FC = () => {
  const navigate = useNavigate();
  const [statusData, setStatusData] = useState<PlacementStatusData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    studentApi.getPlacementStatus().then((res) => {
      if (res.success && res.data) setStatusData(res.data);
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
          <p style={{ color: 'var(--text-secondary)' }}>Retrieving your official placement status...</p>
        </div>
      </div>
    );
  }

  const status = statusData?.status || 'NOT_PLACED';

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck color="var(--camflow-ochre)" size={24} /> Institutional Placement Status
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Official RGU Placement Office verification & campus job offer status.
        </p>
      </div>

      {/* Main Status Hero Card */}
      <div
        className="card"
        style={{
          marginBottom: '2rem',
          background: status === 'PLACED' ? 'linear-gradient(135deg, rgba(22, 163, 74, 0.12) 0%, rgba(22, 163, 74, 0.03) 100%)' : status === 'IN_PROCESS' ? 'linear-gradient(135deg, rgba(232, 93, 4, 0.12) 0%, rgba(232, 93, 4, 0.03) 100%)' : 'var(--bg-app)',
          borderLeft: status === 'PLACED' ? '6px solid #16a34a' : status === 'IN_PROCESS' ? '6px solid var(--camflow-ochre)' : '6px solid var(--border-color)',
          padding: '2rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ padding: '0.85rem', borderRadius: '50%', background: status === 'PLACED' ? '#16a34a' : status === 'IN_PROCESS' ? 'var(--camflow-ochre)' : 'var(--border-color)', color: '#fff' }}>
            <Award size={32} />
          </div>
          <div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
              CURRENT STATUS
            </span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: status === 'PLACED' ? '#16a34a' : 'var(--camflow-ink)' }}>
              {status === 'PLACED' ? 'CONGRATULATIONS! PLACED ON CAMPUS' : status === 'IN_PROCESS' ? 'RECRUITMENT IN PROGRESS' : 'NOT PLACED YET'}
            </h2>
          </div>
        </div>

        {status === 'PLACED' && (
          <div style={{ marginTop: '1.25rem', padding: '1.25rem', background: '#fff', borderRadius: 'var(--radius-md)', border: '1px solid #16a34a' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#16a34a', marginBottom: '0.5rem' }}>
              Official Campus Offer Summary
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Recruiting Company:</span>
                <strong style={{ display: 'block', color: 'var(--camflow-ink)' }}>{statusData?.companyName}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Job Designation:</span>
                <strong style={{ display: 'block', color: 'var(--camflow-ink)' }}>{statusData?.jobTitle}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Annual CTC Package:</span>
                <strong style={{ display: 'block', color: '#16a34a', fontSize: '1.1rem' }}>{statusData?.ctcLpa} LPA</strong>
              </div>
            </div>
          </div>
        )}

        {status === 'IN_PROCESS' && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
            You have active job applications in the placement pipeline. Stay updated on upcoming interview schedules and technical rounds.
          </p>
        )}

        {status === 'NOT_PLACED' && (
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1rem' }}>
              You are currently registered and eligible for upcoming campus placement drives. Make sure your profile details and technical skills are fully updated.
            </p>
            <button onClick={() => navigate('/student/jobs')} className="btn btn-primary">
              Explore Active Campus Jobs <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Active Applications Timeline */}
      <div className="card">
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>Placement Application Pipeline</h3>
        {statusData?.activeApplications && statusData.activeApplications.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {statusData.activeApplications.map((app) => (
              <div
                key={app.id}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',

                  alignItems: 'center',
                  background: 'var(--bg-app)',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>{app.jobTitle}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--camflow-ochre)', fontWeight: 600, margin: '0.2rem 0' }}>
                    <Building size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {app.companyName}
                  </p>
                </div>
                <span className={`badge ${app.stage === 'SELECTED' || app.stage === 'OFFER_ISSUED' ? 'badge-success' : app.stage === 'SHORTLISTED' ? 'badge-warning' : 'badge-info'}`}>
                  {app.stage}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <FileCheck size={28} color="var(--text-muted)" style={{ margin: '0 auto 0.5rem auto' }} />
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No applications active in the current placement cycle.</p>
          </div>
        )}
      </div>
    </div>
  );
};
