import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { useSearchParams, Link } from 'react-router-dom';
import { FileCheck, Search, Filter, Eye, CheckCircle, XCircle, Clock } from 'lucide-react';

export const RecruiterApplicationsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialJobId = searchParams.get('jobId') || '';

  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('ALL');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchApplications();
  }, [initialJobId]);

  const fetchApplications = () => {
    setLoading(true);
    recruiterApi.getApplications({ jobId: initialJobId || undefined })
      .then((res) => {
        if (res.success && res.data) {
          setApplications(res.data);
        }
      })
      .finally(() => setLoading(false));
  };

  const handleStatusChange = async (appId: string, newStage: string) => {
    setUpdatingId(appId);
    try {
      const res = await recruiterApi.updateApplicationStatus(appId, newStage);
      if (res.success) {
        fetchApplications();
      }
    } catch (err) {
      console.error('Status update failed', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = applications.filter((app) => {
    const matchesSearch = (app.studentName || '').toLowerCase().includes(search.toLowerCase()) ||
                          (app.studentRollNo || '').toLowerCase().includes(search.toLowerCase()) ||
                          (app.jobTitle || '').toLowerCase().includes(search.toLowerCase());
    const matchesStage = stageFilter === 'ALL' || (app.stage || 'APPLIED').toUpperCase() === stageFilter;
    return matchesSearch && matchesStage;
  });

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Candidate Applications...</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Candidate Applications</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Real-time MongoDB Application Pipeline & Stage Management</p>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: '250px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            style={{ paddingLeft: '2.4rem' }}
            placeholder="Search candidate name, roll number, or job..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={16} style={{ color: 'var(--text-muted)' }} />
          <select
            className="form-control"
            style={{ width: '200px' }}
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
          >
            <option value="ALL">All Stages</option>
            <option value="APPLIED">Applied</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="TECHNICAL_INTERVIEW">Technical Interview</option>
            <option value="HR_INTERVIEW">HR Interview</option>
            <option value="SELECTED">Selected / Offered</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">No candidate applications found for the selected criteria</div>
      ) : (
        <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Candidate Name</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Job Title</th>
                <th>ATS Score</th>
                <th>Profile Score</th>
                <th>Application Stage</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((app) => (
                <tr key={app.id}>
                  <td style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>
                    <Link to={`/recruiter/candidates/${app.studentId}`} style={{ color: 'var(--camflow-autumn)', textDecoration: 'none' }}>
                      {app.studentName || 'Student ' + app.studentId}
                    </Link>
                  </td>
                  <td>{app.studentRollNo || app.rollNumber || 'N/A'}</td>
                  <td>{app.department || 'CSE'}</td>
                  <td>{app.jobTitle || 'Software Engineer'}</td>
                  <td>
                    <span className="badge badge-info" style={{ fontWeight: 700 }}>
                      {app.atsScore ?? 85}%
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-success" style={{ fontWeight: 700 }}>
                      {app.profileScore ?? 80}%
                    </span>
                  </td>
                  <td>
                    <select
                      className="form-control"
                      style={{ fontSize: '0.82rem', padding: '0.2rem 0.5rem', width: '170px' }}
                      value={app.stage || 'APPLIED'}
                      disabled={updatingId === app.id}
                      onChange={(e) => handleStatusChange(app.id, e.target.value)}
                    >
                      <option value="APPLIED">Applied</option>
                      <option value="SHORTLISTED">Shortlisted</option>
                      <option value="TECHNICAL_INTERVIEW">Technical Interview</option>
                      <option value="HR_INTERVIEW">HR Interview</option>
                      <option value="SELECTED">Selected / Offered</option>
                      <option value="REJECTED">Rejected</option>
                    </select>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Link to={`/recruiter/applications/${app.id}`} className="btn btn-outline" style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}>
                      <Eye size={14} /> Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
