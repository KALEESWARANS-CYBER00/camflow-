import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { BarChart3, PieChart, Briefcase, Users, CheckCircle2, TrendingUp } from 'lucide-react';

export const RecruiterReportsPage: React.FC = () => {
  const [reports, setReports] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    recruiterApi.getReports()
      .then((res) => {
        if (res.success && res.data) {
          setReports(res.data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Recruiter Reports...</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Recruitment Analytics & Reports</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Real-time Funnel Breakdown & Performance Metrics</p>
      </div>

      <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PieChart size={18} style={{ color: 'var(--camflow-autumn)' }} /> Application Funnel Breakdown
          </h3>
          {!reports?.statusBreakdown || Object.keys(reports.statusBreakdown).length === 0 ? (
            <div className="empty-state">No status breakdown data</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {Object.entries(reports.statusBreakdown).map(([status, count]: [string, any]) => (
                <div key={status} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontWeight: 600, color: 'var(--camflow-ink)', textTransform: 'uppercase', fontSize: '0.85rem' }}>{status}</span>
                  <span className="badge badge-primary" style={{ fontSize: '0.9rem', fontWeight: 700 }}>{count} Candidate(s)</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={18} style={{ color: 'var(--camflow-oxblood)' }} /> Departmental Breakdown
          </h3>
          {!reports?.departmentBreakdown || Object.keys(reports.departmentBreakdown).length === 0 ? (
            <div className="empty-state">No department breakdown data</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {Object.entries(reports.departmentBreakdown).map(([dept, count]: [string, any]) => (
                <div key={dept} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}>
                  <span style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{dept}</span>
                  <span className="badge badge-info" style={{ fontSize: '0.9rem', fontWeight: 700 }}>{count} Candidate(s)</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
