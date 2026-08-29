import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { JobApplication } from '../types';
import { FileCheck, Building, User as UserIcon } from 'lucide-react';

export const MemberApplicationsPage: React.FC = () => {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
    const interval = setInterval(() => loadData(true), 15000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async (isBackground = false) => {
    try {
      if (!isBackground) setLoading(true);
      const res = await api.get('/org-member/applications');
      if (res.data?.success) {
        setApplications(res.data.data);
      }
    } catch (err) {
      console.error('Failed to load applications', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="page-wrapper"><p className="text-secondary">Loading applications...</p></div>;

  return (
    <div className="page-wrapper relative">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-xl font-bold flex items-center gap-2 mb-1">
            <FileCheck className="text-brand" /> Student Applications
          </h1>
          <p className="text-sm text-secondary">Review and manage student job applications</p>
        </div>
      </div>

      <div className="card table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Job Role & Company</th>
              <th>Date Applied</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app.id}>
                <td>
                  <div className="font-medium flex items-center gap-2">
                    <UserIcon size={14} className="text-muted" />
                    {app.studentName}
                  </div>
                  <div className="text-xs text-secondary mt-1">{app.studentEmail}</div>
                </td>
                <td>
                  <div className="font-medium">{app.jobTitle}</div>
                  <div className="flex items-center gap-1 text-xs text-secondary mt-1">
                    <Building size={12} className="text-muted" />
                    {app.companyName}
                  </div>
                </td>
                <td>{app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'N/A'}</td>
                <td>
                  <span className={`status-badge ${app.status.toLowerCase()}`}>
                    {app.status}
                  </span>
                </td>
                <td className="text-right">
                  <button className="btn btn-sm btn-secondary">Review</button>
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-secondary">
                  No student applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};