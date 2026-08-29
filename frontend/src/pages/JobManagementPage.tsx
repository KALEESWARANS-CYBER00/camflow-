import React, { useEffect, useState } from 'react';
import { orgAdminApi } from '../services/api';
import { Job, Company } from '../types';
import { BriefcaseBusiness, Search, DollarSign, MapPin, Layers } from 'lucide-react';

export const JobManagementPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchData = () => {
    setLoading(true);
    orgAdminApi.getJobs().then((res) => {
      if (res.success && res.data) setJobs(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = jobs.filter(
    (j) =>
      j.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
      j.companyName.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Job Postings & Campus Opportunities
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Inspect campus hiring opportunities, CTC packages, eligibility criteria, and applicant metrics
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)', width: '280px' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search jobs, companies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)', padding: '1rem', textAlign: 'center' }}>Loading campus job opportunities...</p>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <BriefcaseBusiness size={42} color="var(--camflow-orange)" style={{ margin: '0 auto 0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>No Job Opportunities Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Jobs are created and forwarded by Organization Members for Admin review.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>CTC (LPA)</th>
                  <th>Location</th>
                  <th>Min CGPA</th>
                  <th>Job Status</th>
                  <th>Applicants</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((j) => (
                  <tr key={j.id}>
                    <td><strong style={{ color: 'var(--camflow-ink)' }}>{j.jobTitle}</strong></td>
                    <td>{j.companyName}</td>
                    <td><span style={{ color: '#059669', fontWeight: 700 }}>₹{j.ctcLpa} LPA</span></td>
                    <td>{j.location}</td>
                    <td><span style={{ fontWeight: 600 }}>{j.minCgpa || 6.0} CGPA</span></td>
                    <td>
                      <span className={`status-badge ${j.status.toLowerCase()}`}>{j.status}</span>
                    </td>
                    <td><strong>{j.applicationsCount || 0}</strong> Applicants</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
