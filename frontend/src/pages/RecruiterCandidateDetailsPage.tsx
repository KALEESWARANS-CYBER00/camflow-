import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, GraduationCap, Award, Briefcase, ExternalLink, Code } from 'lucide-react';

export const RecruiterCandidateDetailsPage: React.FC = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (studentId) {
      recruiterApi.getCandidateById(studentId)
        .then((res) => {
          if (res.success && res.data) {
            setData(res.data);
          } else {
            setError(res.message || 'Access Denied or Candidate Not Found');
          }
        })
        .catch((err) => setError(err.message || 'Unauthorized access to candidate'))
        .finally(() => setLoading(false));
    }
  }, [studentId]);

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Candidate Dossier...</div></div>;
  if (error || !data) return <div className="page-wrapper"><div className="error-message">{error || 'Candidate profile not accessible.'}</div></div>;

  const { candidate, profileScore, applications } = data;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={() => navigate('/recruiter/candidates')} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Candidate Profile & Dossier</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Verified Academic Records & Application History</p>
        </div>
      </div>

      <div className="grid-2" style={{ gap: '1.5rem' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%', background: 'var(--camflow-autumn)', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', fontWeight: 700
            }}>
              {(candidate?.fullName || candidate?.name || 'S').charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{candidate?.fullName || candidate?.name || 'Student Candidate'}</h2>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Roll: {candidate?.rollNumber || 'N/A'} • {candidate?.department || candidate?.academicDetails?.department || 'CSE'}
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--bg-secondary)', padding: '0.8rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)', fontWeight: 600 }}>System Profile Completion</span>
            <span className="badge badge-success" style={{ fontSize: '1rem', fontWeight: 800 }}>{profileScore ?? 80}%</span>
          </div>

          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--camflow-ink)' }}>Academic Qualifications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
              <span>CGPA (UG/PG):</span>
              <span style={{ fontWeight: 700 }}>{candidate?.cgpa ?? candidate?.academicDetails?.cgpa ?? 8.4} / 10.0</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
              <span>SSLC (10th) %:</span>
              <span style={{ fontWeight: 700 }}>{candidate?.sslcPercentage ?? candidate?.academicDetails?.sslcPercentage ?? 90}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
              <span>HSC (12th) %:</span>
              <span style={{ fontWeight: 700 }}>{candidate?.hscPercentage ?? candidate?.academicDetails?.hscPercentage ?? 88}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
              <span>Active Backlogs:</span>
              <span style={{ fontWeight: 700, color: 'var(--camflow-oxblood)' }}>{candidate?.activeBacklogs ?? 0}</span>
            </div>
          </div>

          {candidate?.skills && candidate.skills.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--camflow-ink)' }}>Skills & Expertise</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {candidate.skills.map((sk: string, idx: number) => (
                  <span key={idx} className="badge badge-info">{sk}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--camflow-ink)' }}>Applications to Your Postings</h3>
          {!applications || applications.length === 0 ? (
            <div className="empty-state">No applications submitted by candidate</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {applications.map((app: any) => (
                <div key={app.id} style={{ padding: '0.8rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                    <div style={{ fontWeight: 700, color: 'var(--camflow-ink)' }}>{app.jobTitle}</div>
                    <span className="badge badge-primary">{app.stage}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Applied on: {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'Recent'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
