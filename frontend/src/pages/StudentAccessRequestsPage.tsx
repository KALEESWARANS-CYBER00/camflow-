import React, { useEffect, useState } from 'react';
import { orgAdminApi } from '../services/api';
import { AccessRequest } from '../types';
import { UserPlus, CheckCircle, XCircle, Clock, Search, ShieldCheck } from 'lucide-react';

export const StudentAccessRequestsPage: React.FC = () => {
  const [requests, setRequests] = useState<AccessRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchRequests = () => {
    setLoading(true);
    orgAdminApi.getAccessRequests().then((res) => {
      if (res.success && res.data) setRequests(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleApprove = async (id: string) => {
    setActionLoading(id);
    const res = await orgAdminApi.approveAccessRequest(id);
    if (res.success) {
      fetchRequests();
    }
    setActionLoading(null);
  };

  const handleReject = async (id: string) => {
    setActionLoading(id);
    const res = await orgAdminApi.rejectAccessRequest(id);
    if (res.success) {
      fetchRequests();
    }
    setActionLoading(null);
  };

  const filtered = requests.filter(
    (r) =>
      r.studentName.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      r.rollNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Student Portal Access Requests
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Review self-registration applications from students requesting institutional portal access
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)', width: '280px' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search by Roll No, Name, Email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)', padding: '1rem', textAlign: 'center' }}>Loading access requests...</p>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <ShieldCheck size={42} color="var(--camflow-orange)" style={{ margin: '0 auto 0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>No Pending Access Requests</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>All student access requests for your campus have been reviewed.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Student Name</th>
                  <th>Institutional Email</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Requested Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td><strong style={{ color: 'var(--camflow-ink)' }}>{r.rollNumber}</strong></td>
                    <td>{r.studentName}</td>
                    <td>{r.email}</td>
                    <td>{r.department}</td>
                    <td>
                      <span className={`status-badge ${r.status.toLowerCase()}`}>{r.status}</span>
                    </td>
                    <td>{new Date(r.requestedAt).toLocaleDateString()}</td>
                    <td style={{ textAlign: 'right' }}>
                      {r.status === 'PENDING' ? (
                        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'flex-end' }}>
                          <button
                            className="btn btn-primary btn-sm"
                            disabled={actionLoading === r.id}
                            onClick={() => handleApprove(r.id)}
                          >
                            <CheckCircle size={14} /> Approve
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            disabled={actionLoading === r.id}
                            onClick={() => handleReject(r.id)}
                          >
                            <XCircle size={14} /> Reject
                          </button>
                        </div>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Reviewed</span>
                      )}
                    </td>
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
