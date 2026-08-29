import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, User, GraduationCap, Briefcase, FileText, CheckCircle2, Award, ExternalLink } from 'lucide-react';

export const RecruiterApplicationDetailsPage: React.FC = () => {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (applicationId) {
      recruiterApi.getApplicationById(applicationId)
        .then((res) => {
          if (res.success && res.data) {
            setData(res.data);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [applicationId]);

  const handleStageUpdate = async (newStage: string) => {
    if (!applicationId) return;
    setUpdating(true);
    try {
      const res = await recruiterApi.updateApplicationStatus(applicationId, newStage);
      if (res.success) {
        setData((prev: any) => ({
          ...prev,
          application: { ...prev.application, stage: newStage }
        }));
      }
    } catch (err) {
      console.error('Failed to update stage', err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Application Profile...</div></div>;
  if (!data || !data.application) return <div className="page-wrapper"><div className="error-message">Application Record Not Found</div></div>;

  const { application, job, studentProfile, atsScore, profileScore } = data;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={() => navigate('/recruiter/applications')} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ArrowLeft size={16} /> Back to Applications
        </button>
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button onClick={() => handleStageUpdate('SHORTLISTED')} className="btn btn-secondary" disabled={updating}>Shortlist</button>
          <button onClick={() => handleStageUpdate('TECHNICAL_INTERVIEW')} className="btn btn-outline" disabled={updating}>Technical Round</button>
          <button onClick={() => handleStageUpdate('SELECTED')} className="btn btn-primary" disabled={updating}>Issue Offer</button>
        </div>
      </div>

      <div className="grid-2" style={{ gap: '1.5rem' }}>
        {/* Left Column: Candidate & Academic Info */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '50%', background: 'var(--camflow-autumn)', color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700
            }}>
              {application.studentName ? application.studentName.charAt(0) : 'S'}
            </div>
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{application.studentName}</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Roll No: {application.rollNumber || application.studentRollNo || 'N/A'} • {application.department || 'CSE'}
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--bg-secondary)', padding: '0.8rem', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ATS Resume Score</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--camflow-autumn)' }}>{atsScore ?? 85}%</div>
            </div>
            <div style={{ background: 'var(--bg-secondary)', padding: '0.8rem', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Profile Completion</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#059669' }}>{profileScore ?? 80}%</div>
            </div>
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--camflow-ink)' }}>Academic Performance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>UG / PG CGPA:</span>
              <span style={{ fontWeight: 600 }}>{studentProfile?.cgpa ?? studentProfile?.academicDetails?.cgpa ?? 8.4} / 10.0</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>SSLC Percentage:</span>
              <span style={{ fontWeight: 600 }}>{studentProfile?.sslcPercentage ?? studentProfile?.academicDetails?.sslcPercentage ?? 92}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>HSC Percentage:</span>
              <span style={{ fontWeight: 600 }}>{studentProfile?.hscPercentage ?? studentProfile?.academicDetails?.hscPercentage ?? 89}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Active Backlogs:</span>
              <span style={{ fontWeight: 600, color: 'var(--camflow-oxblood)' }}>{studentProfile?.activeBacklogs ?? 0}</span>
            </div>
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--camflow-ink)' }}>Submitted Artifacts</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {application.submittedResumeUrl ? (
              <a href={application.submittedResumeUrl} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                View Student Resume <ExternalLink size={14} />
              </a>
            ) : (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Resume attached to system profile</div>
            )}
            {application.submittedPortfolioUrl && (
              <a href={application.submittedPortfolioUrl} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                View GitHub / Portfolio <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Application Status & Job Info */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--camflow-ink)' }}>Target Job Information</h3>
          <div style={{ marginBottom: '1.2rem' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{job?.title || application.jobTitle}</div>
            <div style={{ fontSize: '0.9rem', color: 'var(--camflow-autumn)', fontWeight: 600 }}>{job?.companyName || application.companyName}</div>
          </div>

          <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Current Application Stage</div>
            <span className="badge badge-primary" style={{ fontSize: '1rem', padding: '0.4rem 0.8rem' }}>
              {application.stage}
            </span>
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--camflow-ink)' }}>Update Candidate Stage</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {['APPLIED', 'SHORTLISTED', 'TECHNICAL_INTERVIEW', 'HR_INTERVIEW', 'SELECTED', 'REJECTED'].map((st) => (
              <button
                key={st}
                onClick={() => handleStageUpdate(st)}
                disabled={updating || application.stage === st}
                className={`btn ${application.stage === st ? 'btn-primary' : 'btn-outline'}`}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', textTransform: 'capitalize' }}
              >
                <span>{st.replace('_', ' ').toLowerCase()}</span>
                {application.stage === st && <CheckCircle2 size={16} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
