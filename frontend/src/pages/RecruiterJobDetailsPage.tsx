import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { Job } from '../types';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Building, MapPin, Briefcase, Calendar, GraduationCap, CheckCircle2, Users } from 'lucide-react';

export const RecruiterJobDetailsPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (jobId) {
      recruiterApi.getJobById(jobId)
        .then((res) => {
          if (res.success && res.data) {
            setJob(res.data);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [jobId]);

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Job Details...</div></div>;
  if (!job) return <div className="page-wrapper"><div className="error-message">Job Posting Not Found</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={() => navigate('/recruiter/jobs')} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ArrowLeft size={16} /> Back to Jobs
        </button>
        <Link to={`/recruiter/applications?jobId=${job.id}`} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Users size={16} /> View Job Applications
        </Link>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>{job.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--camflow-autumn)', fontWeight: 600, fontSize: '1.1rem', marginTop: '0.3rem' }}>
              <Building size={18} /> {job.companyName || 'Associated Enterprise'}
            </div>
          </div>
          <span className={`badge badge-${job.status?.toLowerCase() === 'closed' ? 'danger' : 'success'}`} style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem' }}>
            {job.status || 'OPEN'}
          </span>
        </div>

        <div className="grid-2" style={{ gap: '1rem', background: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <MapPin size={18} style={{ color: 'var(--camflow-oxblood)' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Location</div>
              <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{job.location || 'Hybrid / On-site'}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Briefcase size={18} style={{ color: 'var(--camflow-autumn)' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>CTC Package</div>
              <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>₹{job.ctc ? job.ctc.toLocaleString() : '8,50,000'} LPA</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <GraduationCap size={18} style={{ color: '#146ebe' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Eligibility Criteria</div>
              <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>CGPA: {job.eligibilityCriteria?.minCgpa || 6.5}+ | Max Backlogs: {job.eligibilityCriteria?.maxHistoryBacklogs ?? 1}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Calendar size={18} style={{ color: '#d97706' }} />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Application Deadline</div>
              <div style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{job.deadline ? new Date(job.deadline).toLocaleDateString() : 'Open'}</div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--camflow-ink)' }}>Job Description</h3>
          <p style={{ color: 'var(--camflow-ink)', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
            {job.description || 'No detailed description specified.'}
          </p>
        </div>

        {job.hiringRounds && job.hiringRounds.length > 0 && (
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.8rem', color: 'var(--camflow-ink)' }}>Hiring Workflow Rounds</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {job.hiringRounds.map((round: any, idx: number) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.6rem 0.8rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--camflow-oxblood)' }} />
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>Round {idx + 1}:</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{round.name || round.title || 'Technical Assessment'}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
