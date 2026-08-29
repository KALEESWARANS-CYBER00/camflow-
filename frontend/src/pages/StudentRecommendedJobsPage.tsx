import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi } from '../services/api';
import { Job } from '../types';
import { Briefcase, Building, MapPin, Sparkles, ArrowRight, Bookmark } from 'lucide-react';

export const StudentRecommendedJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    studentApi.getRecommendedJobs().then((res) => {
      if (res.success && res.data) setJobs(res.data);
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
          <p style={{ color: 'var(--text-secondary)' }}>Analyzing your profile for recommended jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles color="var(--camflow-ochre)" size={24} /> AI Recommended Jobs
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Handpicked placement opportunities tailored to your academic branch, CGPA, and technical skills.
          </p>
        </div>
        <button onClick={() => navigate('/student/jobs')} className="btn btn-secondary btn-sm">
          All Campus Jobs
        </button>
      </div>

      {jobs.length > 0 ? (
        <div className="grid-2">
          {jobs.map((job) => (
            <div key={job.id} className="card" style={{ borderLeft: '4px solid var(--camflow-ochre)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{job.jobTitle}</h3>
                  <p style={{ color: 'var(--camflow-ochre)', fontWeight: 600, fontSize: '0.85rem' }}>
                    <Building size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {job.companyName}
                  </p>
                </div>
                <span className="badge badge-success" style={{ background: 'rgba(232, 93, 4, 0.1)', color: 'var(--camflow-ochre)', fontWeight: 700 }}>
                  High Match
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--camflow-ink)' }}>{job.ctcLpa ? `${job.ctcLpa} LPA` : 'Best Package'}</span>
                <span style={{ color: 'var(--text-secondary)' }}><MapPin size={12} style={{ display: 'inline' }} /> {job.location || 'Pan India'}</span>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {job.jobDescription}
              </p>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={() => navigate('/student/jobs')} className="btn btn-primary btn-sm">
                  View & Apply <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <Sparkles size={32} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>No specific recommendations found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Complete your skills profile and academic details to receive targeted recommendations.
          </p>
          <button onClick={() => navigate('/student/jobs')} className="btn btn-primary">
            Browse All Campus Jobs
          </button>
        </div>
      )}
    </div>
  );
};
