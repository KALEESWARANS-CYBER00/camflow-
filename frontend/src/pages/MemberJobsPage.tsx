import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Job } from '../types';
import { BriefcaseBusiness, Building, Trash2, X } from 'lucide-react';

export const MemberJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

  useEffect(() => {
    loadJobs();
    const interval = setInterval(() => loadJobs(true), 15000);
    return () => clearInterval(interval);
  }, []);

  const loadJobs = async (isBackground = false) => {
    try {
      if (!isBackground) setLoading(true);
      const res = await api.get('/org-member/jobs');
      if (res.data?.success) {
        setJobs(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load jobs', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!jobToDelete) return;
    try {
      await api.delete(`/org-member/jobs/${jobToDelete.id}`);
      setJobToDelete(null);
      loadJobs();
    } catch (err) {
      console.error('Failed to delete job', err);
      alert('Unable to delete this job. You may not have permission.');
      setJobToDelete(null);
    }
  };

  if (loading) return <div className="page-wrapper"><p className="text-secondary">Loading jobs...</p></div>;

  return (
    <div className="page-wrapper relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2 mb-1">
            <BriefcaseBusiness className="text-brand" /> Placement Jobs
          </h1>
          <p className="text-sm text-secondary">Manage placement drives and open roles</p>
        </div>
      </div>

      <div className="card table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Job Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>CTC (LPA)</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td className="font-medium">{job.jobTitle}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <Building size={14} className="text-muted" />
                    {job.companyName}
                  </div>
                </td>
                <td>{job.location}</td>
                <td>{job.ctcLpa}</td>
                <td>
                  <span className={`status-badge ${job.status.toLowerCase()}`}>
                    {job.status}
                  </span>
                </td>
                <td className="text-right">
                  <button 
                    onClick={() => setJobToDelete(job)}
                    className="p-2 text-secondary hover:text-danger hover:bg-danger-bg rounded-md transition-colors inline-flex items-center"
                    title="Delete Job"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-8 text-secondary">
                  No jobs found in the system.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {jobToDelete && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full bg-surface-elevated border-danger shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                <Trash2 className="text-danger" /> Delete Job
              </h2>
              <button onClick={() => setJobToDelete(null)} className="text-secondary hover:text-primary">
                <X size={20} />
              </button>
            </div>
            
            <p className="text-sm text-secondary mb-4">
              Are you sure you want to delete this job?
            </p>
            <div className="bg-surface p-3 rounded-md border border-border mb-6">
              <div className="font-medium text-primary">{jobToDelete.jobTitle}</div>
              <div className="text-sm text-secondary">{jobToDelete.companyName}</div>
            </div>
            <p className="text-xs text-muted mb-6">
              Existing applications and placement history will be preserved if history exists. This action cannot be undone.
            </p>
            
            <div className="flex justify-end gap-3">
              <button onClick={() => setJobToDelete(null)} className="btn btn-secondary">
                Cancel
              </button>
              <button onClick={handleDelete} className="btn btn-danger">
                Delete Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};