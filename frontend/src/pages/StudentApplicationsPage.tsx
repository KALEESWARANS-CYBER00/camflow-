import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi } from '../services/api';
import { JobApplication } from '../types';
import {
  FileCheck,
  Building,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  FileText,
  ExternalLink,
  Ban
} from 'lucide-react';

export const StudentApplicationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);
  const [withdrawing, setWithdrawing] = useState<boolean>(false);
  const [actionMsg, setActionMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadApplications = async () => {
    try {
      setLoading(true);
      const res = await studentApi.getMyApplications();
      if (res.success && res.data) {
        setApplications(res.data);
      }
    } catch (err) {
      console.error('Error loading applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleWithdraw = async (appId: string) => {
    if (!window.confirm('Are you sure you want to withdraw this job application? This action is recorded in placement audit logs.')) return;
    setWithdrawing(true);
    setActionMsg(null);
    try {
      const res = await studentApi.withdrawApplication(appId);
      if (res.success) {
        setActionMsg({ type: 'success', text: 'Application withdrawn successfully.' });
        await loadApplications();
        if (selectedApp) setSelectedApp(res.data || null);
      } else {
        setActionMsg({ type: 'error', text: res.error?.message || 'Failed to withdraw application.' });
      }
    } catch (err: any) {
      setActionMsg({ type: 'error', text: err.response?.data?.error?.message || 'Error withdrawing application.' });
    } finally {
      setWithdrawing(false);
    }
  };

  const getStageBadge = (stage: string) => {
    switch (stage?.toUpperCase()) {
      case 'SHORTLISTED':
        return <span className="badge badge-warning"><Clock size={12} /> SHORTLISTED</span>;
      case 'INTERVIEW_SCHEDULED':
      case 'INTERVIEW':
        return <span className="badge badge-info"><Clock size={12} /> INTERVIEW SCHEDULED</span>;
      case 'SELECTED':
      case 'OFFER_ISSUED':
        return <span className="badge badge-success"><CheckCircle2 size={12} /> OFFER ISSUED</span>;
      case 'REJECTED':
        return <span className="badge badge-danger"><XCircle size={12} /> REJECTED</span>;
      case 'WITHDRAWN':
        return <span className="badge badge-secondary"><Ban size={12} /> WITHDRAWN</span>;
      default:
        return <span className="badge badge-info"><Clock size={12} /> APPLIED</span>;
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading application history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            My Placement Applications
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Real-time status tracking across company recruitment drives.
          </p>
        </div>
        <button onClick={() => navigate('/student/jobs')} className="btn btn-primary btn-sm">
          Browse Active Jobs
        </button>
      </div>

      {actionMsg && (
        <div className={`alert ${actionMsg.type === 'success' ? 'alert-success' : 'alert-error'}`} style={{ marginBottom: '1rem' }}>
          {actionMsg.text}
        </div>
      )}

      {applications.length > 0 ? (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Company & Job Title</th>
                <th>Applied Date</th>
                <th>ATS Matching Score</th>
                <th>Application Stage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>
                    <div>
                      <strong style={{ fontSize: '0.95rem', color: 'var(--camflow-ink)' }}>{app.jobTitle}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', fontWeight: 600 }}>
                        <Building size={12} style={{ display: 'inline', marginRight: '4px' }} />
                        {app.companyName}
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </td>
                  <td>
                    <span className="badge badge-info" style={{ background: 'rgba(232, 93, 4, 0.1)', color: 'var(--camflow-ochre)', fontWeight: 700 }}>
                      {(app as any).atsScore ? `${(app as any).atsScore}%` : '85% Match'}
                    </span>
                  </td>
                  <td>{getStageBadge(app.stage)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => setSelectedApp(app)} className="btn btn-secondary btn-sm">
                        Details
                      </button>
                      {app.stage !== 'WITHDRAWN' && app.stage !== 'OFFER_ISSUED' && app.stage !== 'REJECTED' && (
                        <button onClick={() => handleWithdraw(app.id)} className="btn btn-danger btn-sm">
                          Withdraw
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
          <FileCheck size={36} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>No Job Applications Submitted</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            You have not applied for any campus placement drives yet.
          </p>
          <button onClick={() => navigate('/student/jobs')} className="btn btn-primary">
            Explore Campus Jobs
          </button>
        </div>
      )}

      {/* Application Details Modal */}
      {selectedApp && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(3, 7, 30, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',

            zIndex: 1000,
            padding: '1rem',
          }}
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>{selectedApp.jobTitle}</h2>
                <p style={{ color: 'var(--camflow-ochre)', fontWeight: 600, fontSize: '0.9rem' }}>{selectedApp.companyName}</p>
              </div>
              <button onClick={() => setSelectedApp(null)} className="btn btn-secondary btn-sm">
                ✕
              </button>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Application Status:</span>
                {getStageBadge(selectedApp.stage)}
              </div>

              <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-app)', fontSize: '0.85rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Student Name:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedApp.studentName || 'Student'}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Roll Number:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{(selectedApp as any).rollNumber || 'N/A'}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Applied On:</span>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{new Date(selectedApp.appliedAt).toLocaleString()}</strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>ATS Score Match:</span>
                  <strong style={{ display: 'block', color: 'var(--camflow-ochre)' }}>{(selectedApp as any).atsScore || 85}%</strong>
                </div>
              </div>
            </div>

            {/* Submitted Resume Link */}
            {(selectedApp as any).resumeLink && (
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">Submitted Resume</label>
                <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                    <FileText size={16} color="var(--camflow-ochre)" />
                    <span style={{ wordBreak: 'break-all' }}>{(selectedApp as any).resumeLink}</span>
                  </div>
                  <a href={(selectedApp as any).resumeLink} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    Open <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button onClick={() => setSelectedApp(null)} className="btn btn-secondary">
                Close
              </button>
              {selectedApp.stage !== 'WITHDRAWN' && selectedApp.stage !== 'OFFER_ISSUED' && selectedApp.stage !== 'REJECTED' && (
                <button
                  onClick={() => handleWithdraw(selectedApp.id)}
                  className="btn btn-danger"
                  disabled={withdrawing}
                >
                  {withdrawing ? 'Withdrawing...' : 'Withdraw Application'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};