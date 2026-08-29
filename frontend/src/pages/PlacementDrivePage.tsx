import React, { useEffect, useState } from 'react';
import { orgAdminApi } from '../services/api';
import { PlacementDrive, Company, Job } from '../types';
import { CalendarCheck, Plus, CheckCircle2, Clock, MapPin, Users, Award } from 'lucide-react';

export const PlacementDrivePage: React.FC = () => {
  const [drives, setDrives] = useState<PlacementDrive[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState<PlacementDrive | null>(null);
  const [placedCount, setPlacedCount] = useState(1);

  const [newDrive, setNewDrive] = useState<Partial<PlacementDrive>>({
    status: 'SCHEDULED',
    venue: 'RGU Main Auditorium, Tech Zone Campus',
  });

  const fetchData = () => {
    setLoading(true);
    Promise.all([
      orgAdminApi.getDrives(),
      orgAdminApi.getCompanies(),
      orgAdminApi.getJobs(),
    ]).then(([dRes, cRes, jRes]) => {
      if (dRes.success && dRes.data) setDrives(dRes.data);
      if (cRes.success && cRes.data) setCompanies(cRes.data);
      if (jRes.success && jRes.data) setJobs(jRes.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDrive.companyName || !newDrive.jobTitle) return;

    await orgAdminApi.createDrive(newDrive);
    setShowModal(false);
    fetchData();
  };

  const handleCompleteDrive = async () => {
    if (!showCompleteModal) return;
    await orgAdminApi.updateDriveStatus(showCompleteModal.id, 'DRIVE_COMPLETED', {
      placedCount: placedCount,
      selectedCount: placedCount,
      offersCount: placedCount,
    });
    setShowCompleteModal(null);
    fetchData();
  };

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Placement Drives Schedule
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Coordinate campus drives, interviews, offers, and drive completion records
          </p>
        </div>

        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Schedule Placement Drive
        </button>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)', padding: '1rem', textAlign: 'center' }}>Loading placement drives...</p>
        ) : drives.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <CalendarCheck size={42} color="var(--camflow-orange)" style={{ margin: '0 auto 0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>No Campus Drives Scheduled</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Schedule placement drives to track campus interviews and hiring outcomes.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Drive Date</th>
                  <th>Venue</th>
                  <th>Status</th>
                  <th>Applicants</th>
                  <th>Placed Students</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {drives.map((d) => (
                  <tr key={d.id}>
                    <td><strong style={{ color: 'var(--camflow-ink)' }}>{d.companyName}</strong></td>
                    <td>{d.jobTitle}</td>
                    <td>{d.driveDate ? new Date(d.driveDate).toLocaleDateString() : 'TBD'}</td>
                    <td>{d.venue}</td>
                    <td>
                      <span className={`status-badge ${d.status.toLowerCase()}`}>{d.status}</span>
                    </td>
                    <td><strong>{d.totalApplicants || 0}</strong></td>
                    <td><strong style={{ color: '#059669' }}>{d.placedCount || 0}</strong> Placed</td>
                    <td style={{ textAlign: 'right' }}>
                      {d.status !== 'DRIVE_COMPLETED' ? (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => {
                            setShowCompleteModal(d);
                            setPlacedCount(d.placedCount || 1);
                          }}
                        >
                          <CheckCircle2 size={14} /> Mark Completed
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Completed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Schedule Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(3,7,30,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: '100%', maxWidth: '520px', padding: '1.5rem' }}>
            <h3 className="card-title" style={{ marginBottom: '1rem' }}>Schedule Campus Placement Drive</h3>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label className="form-label">Job Opportunity <span className="required">*</span></label>
                <select
                  className="form-select"
                  required
                  onChange={(e) => {
                    const selectedJob = jobs.find(j => j.id === e.target.value);
                    setNewDrive({
                      ...newDrive,
                      jobId: selectedJob?.id || '',
                      jobTitle: selectedJob?.jobTitle || '',
                      companyId: selectedJob?.companyId || '',
                      companyName: selectedJob?.companyName || '',
                    });
                  }}
                >
                  <option value="">Select Job Position...</option>
                  {jobs.map(j => (
                    <option key={j.id} value={j.id}>{j.companyName} — {j.jobTitle}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Drive Date & Time</label>
                <input
                  type="date"
                  className="form-input"
                  onChange={(e) => setNewDrive({ ...newDrive, driveDate: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Venue / Hall</label>
                <input
                  type="text"
                  className="form-input"
                  value={newDrive.venue || ''}
                  onChange={(e) => setNewDrive({ ...newDrive, venue: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Schedule Drive</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Complete Modal */}
      {showCompleteModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(3,7,30,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: '100%', maxWidth: '440px', padding: '1.5rem' }}>
            <h3 className="card-title" style={{ marginBottom: '0.5rem' }}>Mark Placement Drive Completed</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Confirm recruitment outcome for <strong>{showCompleteModal.companyName}</strong> ({showCompleteModal.jobTitle}).
            </p>

            <div className="form-group">
              <label className="form-label">Number of Placed Students</label>
              <input
                type="number"
                min="1"
                className="form-input"
                value={placedCount}
                onChange={(e) => setPlacedCount(parseInt(e.target.value) || 0)}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowCompleteModal(null)}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={handleCompleteDrive}>Confirm Completion</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
