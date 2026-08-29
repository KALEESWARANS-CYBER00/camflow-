import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi } from '../services/api';
import { Job } from '../types';
import { Bookmark, Building, MapPin, Trash2, ArrowRight } from 'lucide-react';

export const StudentSavedJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadSaved = async () => {
    try {
      setLoading(true);
      const res = await studentApi.getSavedJobs();
      if (res.success && res.data) setSavedJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleUnsave = async (jobId: string) => {
    try {
      const res = await studentApi.unsaveJob(jobId);
      if (res.success) {
        setSavedJobs(savedJobs.filter((j) => j.id !== jobId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading your saved job bookmarks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bookmark color="var(--camflow-ochre)" size={24} /> Bookmarked & Saved Jobs
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Keep track of interesting placement postings to apply later.
          </p>
        </div>
        <button onClick={() => navigate('/student/jobs')} className="btn btn-secondary btn-sm">
          Browse All Jobs
        </button>
      </div>

      {savedJobs.length > 0 ? (
        <div className="grid-2">
          {savedJobs.map((job) => (
            <div key={job.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{job.jobTitle}</h3>
                    <p style={{ color: 'var(--camflow-ochre)', fontWeight: 600, fontSize: '0.85rem' }}>
                      <Building size={14} style={{ display: 'inline', marginRight: '4px' }} />
                      {job.companyName}
                    </p>
                  </div>
                  <button onClick={() => handleUnsave(job.id)} className="btn btn-danger btn-sm" title="Remove bookmark">
                    <Trash2 size={14} />
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
                  <span className="badge badge-info">{job.ctcLpa ? `${job.ctcLpa} LPA` : 'Best in Industry'}</span>
                  <span style={{ color: 'var(--text-secondary)' }}><MapPin size={12} style={{ display: 'inline' }} /> {job.location || 'Pan India'}</span>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {job.jobDescription}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                <button onClick={() => navigate('/student/jobs')} className="btn btn-primary btn-sm">
                  View Job & Apply <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
          <Bookmark size={36} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>No Saved Jobs Yet</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            Click the bookmark icon on any job card to save it here for quick access.
          </p>
          <button onClick={() => navigate('/student/jobs')} className="btn btn-primary">
            Explore Campus Jobs
          </button>
        </div>
      )}
    </div>
  );
};
