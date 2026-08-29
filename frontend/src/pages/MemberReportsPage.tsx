import React, { useEffect, useState } from 'react';
import { memberApi } from '../services/api';
import { Job, Company, JobApplication, PlacementDrive, MemberDashboardDto } from '../types';
import { BarChart2, Building, Briefcase, FileCheck, CalendarDays, TrendingUp, RefreshCw, AlertCircle } from 'lucide-react';

export const MemberReportsPage: React.FC = () => {
  const [data, setData]       = useState<MemberDashboardDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  const load = async () => {
    setLoading(true); setError('');
    const [dashRes, appRes] = await Promise.allSettled([
      memberApi.getDashboard(),
      memberApi.getApplications(),
    ]);

    let dash: MemberDashboardDto | null = null;
    if (dashRes.status === 'fulfilled' && dashRes.value?.success && dashRes.value.data) {
      dash = dashRes.value.data;
    }
    setData(dash);
    if (!dash) setError('Failed to load report data. Please retry.');
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const applicationsByStatus = (data?.recentApplications || []).reduce((acc: Record<string, number>, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {});

  const jobsByStatus = (data?.myJobs || []).reduce((acc: Record<string, number>, j) => {
    acc[j.status] = (acc[j.status] || 0) + 1;
    return acc;
  }, {});

  const companiesByStatus = (data?.myCompanies || []).reduce((acc: Record<string, number>, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
            <BarChart2 size={22} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Placement Reports</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            Real-time summary of your placement operations and pipeline metrics
          </p>
        </div>
        <button className="btn btn-secondary" onClick={load} disabled={loading} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {error && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', marginBottom: '1rem', borderLeft: '4px solid var(--camflow-oxblood)' }}>
          <AlertCircle size={20} color="var(--camflow-oxblood)" />
          <span style={{ flex: 1 }}>{error}</span>
          <button className="btn btn-secondary btn-sm" onClick={load}><RefreshCw size={14} /></button>
        </div>
      )}

      {loading ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ width: '36px', height: '36px', border: '3px solid var(--border-color)', borderTopColor: 'var(--camflow-autumn)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
          Generating report...
        </div>
      ) : data && (
        <>
          {/* KPI Cards */}
          <div className="grid-4" style={{ marginBottom: '2rem' }}>
            {[
              { icon: <Building size={22} />, label: 'Partner Companies',  value: data.myCompaniesCount,       color: 'var(--camflow-autumn)' },
              { icon: <Briefcase size={22} />, label: 'Total Jobs',         value: data.myJobsCount,            color: '#d97706' },
              { icon: <TrendingUp size={22} />, label: 'Active Jobs',       value: data.activeJobsCount,        color: '#E85D04' },
              { icon: <FileCheck size={22} />, label: 'Total Applications', value: data.totalApplicationsCount, color: '#10b981' },
            ].map(m => (
              <div key={m.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', background: `${m.color}22`, borderRadius: '12px', color: m.color }}>{m.icon}</div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>{m.label}</div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>{m.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid-3" style={{ gap: '1.25rem' }}>
            {/* Jobs by Status */}
            <ReportCard title="Jobs by Status" icon={<Briefcase size={17} />}>
              {Object.entries(jobsByStatus).length === 0 ? (
                <EmptyBucket label="No job data" />
              ) : Object.entries(jobsByStatus).map(([status, count]) => (
                <StatRow key={status} label={status} value={count} total={data.myJobsCount} />
              ))}
            </ReportCard>

            {/* Applications by Status */}
            <ReportCard title="Applications by Status" icon={<FileCheck size={17} />}>
              {Object.entries(applicationsByStatus).length === 0 ? (
                <EmptyBucket label="No application data" />
              ) : Object.entries(applicationsByStatus).map(([status, count]) => (
                <StatRow key={status} label={status} value={count} total={data.totalApplicationsCount} />
              ))}
            </ReportCard>

            {/* Companies by Status */}
            <ReportCard title="Companies by Status" icon={<Building size={17} />}>
              {Object.entries(companiesByStatus).length === 0 ? (
                <EmptyBucket label="No company data" />
              ) : Object.entries(companiesByStatus).map(([status, count]) => (
                <StatRow key={status} label={status} value={count} total={data.myCompaniesCount} />
              ))}
            </ReportCard>
          </div>

          {/* Recent Jobs Table */}
          {data.myJobs.length > 0 && (
            <div className="card" style={{ marginTop: '1.5rem', padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border-color)', fontWeight: 700, color: 'var(--camflow-ink)', fontSize: '0.95rem' }}>
                Recent Jobs
              </div>
              <table className="data-table">
                <thead><tr><th>Job Title</th><th>Company</th><th>Status</th><th>Applications</th></tr></thead>
                <tbody>
                  {data.myJobs.slice(0, 8).map(j => (
                    <tr key={j.id}>
                      <td style={{ fontWeight: 600 }}>{j.jobTitle}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{j.companyName}</td>
                      <td>
                        <span style={{ padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700,
                          background: j.status === 'OPEN' ? 'rgba(16,185,129,0.12)' : j.status === 'FORWARDED' ? 'rgba(232,93,4,0.12)' : 'rgba(100,116,139,0.12)',
                          color: j.status === 'OPEN' ? '#10b981' : j.status === 'FORWARDED' ? '#E85D04' : '#64748b'
                        }}>
                          {j.status}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{j.applicationsCount ?? 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};

const ReportCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="card">
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--camflow-ink)', fontWeight: 700, fontSize: '0.95rem' }}>
      <span style={{ color: 'var(--camflow-autumn)' }}>{icon}</span> {title}
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>{children}</div>
  </div>
);

const StatRow: React.FC<{ label: string; value: number; total: number }> = ({ label, value, total }) => {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.83rem', marginBottom: '0.25rem' }}>
        <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{label}</span>
        <span style={{ fontWeight: 700, color: 'var(--camflow-ink)' }}>{value} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({pct}%)</span></span>
      </div>
      <div style={{ height: '6px', background: 'var(--border-color)', borderRadius: '999px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: 'var(--camflow-autumn)', borderRadius: '999px', transition: 'width 0.4s ease' }} />
      </div>
    </div>
  );
};

const EmptyBucket: React.FC<{ label: string }> = ({ label }) => (
  <div style={{ textAlign: 'center', padding: '1.5rem 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{label}</div>
);
