import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { Job } from '../types';
import { Link } from 'react-router-dom';
import { Briefcase, Search, MapPin, Building, Calendar, Eye } from 'lucide-react';

export const RecruiterJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    recruiterApi.getJobs()
      .then((res) => {
        if (res.success && res.data) {
          setJobs(res.data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = (job.title || '').toLowerCase().includes(search.toLowerCase()) ||
                          (job.companyName || '').toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || (job.status || 'OPEN').toUpperCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Authorized Jobs...</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Authorized Jobs</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Corporate Job Postings & Hiring Requisitions</p>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            style={{ paddingLeft: '2.4rem' }}
            placeholder="Search by job title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="form-control"
          style={{ width: '180px' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Statuses</option>
          <option value="OPEN">Open</option>
          <option value="ACTIVE">Active</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="card empty-state">No authorized jobs found</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.2rem' }}>
          {filteredJobs.map((job) => (
            <div key={job.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{job.title}</h3>
                    <div style={{ fontSize: '0.85rem', color: 'var(--camflow-autumn)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
                      <Building size={14} /> {job.companyName || 'Corporate Entity'}
                    </div>
                  </div>
                  <span className={`badge badge-${job.status?.toLowerCase() === 'closed' ? 'danger' : 'success'}`}>
                    {job.status || 'OPEN'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={14} /> {job.location || 'Pan India / Hybrid'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Briefcase size={14} /> CTC: ₹{job.ctc ? job.ctc.toLocaleString() : '8,50,000'} LPA
                  </div>
                  {job.deadline && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calendar size={14} /> Deadline: {new Date(job.deadline).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ paddingTop: '0.8rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
                <Link to={`/recruiter/jobs/${job.id}`} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
                  <Eye size={14} /> View Details & JD
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
