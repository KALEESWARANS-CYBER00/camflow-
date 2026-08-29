import React, { useEffect, useState } from 'react';
import { orgAdminApi } from '../services/api';
import { DepartmentReportRow, CompanyReportRow } from '../types';
import { BarChart3, Download, Layers, Building, FileSpreadsheet } from 'lucide-react';

export const AdminReportsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'department' | 'company'>('department');
  const [deptReport, setDeptReport] = useState<DepartmentReportRow[]>([]);
  const [compReport, setCompReport] = useState<CompanyReportRow[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = () => {
    setLoading(true);
    Promise.all([
      orgAdminApi.getDepartmentReport(),
      orgAdminApi.getCompanyReport(),
    ]).then(([dRes, cRes]) => {
      if (dRes.success && dRes.data) setDeptReport(dRes.data);
      if (cRes.success && cRes.data) setCompReport(cRes.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleExportCsv = (type: string) => {
    const token = localStorage.getItem('camflow_token');
    window.open(`/api/org-admin/reports/export/csv?type=${type}&token=${token}`, '_blank');
  };

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Institutional Placement Analytics & Reports
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Real MongoDB database aggregated analytics, department breakdowns, and corporate performance
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={() => handleExportCsv(activeTab)}>
            <Download size={16} /> Export {activeTab === 'department' ? 'Department' : 'Company'} CSV Report
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
        <button
          className={`btn ${activeTab === 'department' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTab('department')}
        >
          <Layers size={16} /> Department-wise Placement Report
        </button>
        <button
          className={`btn ${activeTab === 'company' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTab('company')}
        >
          <Building size={16} /> Company-wise Recruitment Report
        </button>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)', padding: '1rem', textAlign: 'center' }}>Aggregating institutional reports...</p>
        ) : activeTab === 'department' ? (
          deptReport.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No department placement metrics logged yet.</p>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Department Name</th>
                    <th>Total Students</th>
                    <th>Placed Students</th>
                    <th>Yet to be Placed</th>
                    <th>Placement %</th>
                  </tr>
                </thead>
                <tbody>
                  {deptReport.map((r, idx) => (
                    <tr key={idx}>
                      <td><strong style={{ color: 'var(--camflow-ink)' }}>{r.departmentName}</strong></td>
                      <td>{r.totalStudents}</td>
                      <td><strong style={{ color: '#059669' }}>{r.placedStudents}</strong></td>
                      <td><strong style={{ color: '#dc2626' }}>{r.yetToBePlacedStudents}</strong></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div style={{ flex: 1, height: '8px', background: '#e5e7eb', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                            <div style={{ width: `${r.placementPercentage}%`, height: '100%', background: 'var(--camflow-orange)' }} />
                          </div>
                          <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{r.placementPercentage}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : (
          compReport.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No corporate placement metrics logged yet.</p>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Company Name</th>
                    <th>Jobs Offered</th>
                    <th>Drives Conducted</th>
                    <th>Placed Students</th>
                    <th>Highest Package</th>
                  </tr>
                </thead>
                <tbody>
                  {compReport.map((c, idx) => (
                    <tr key={idx}>
                      <td><strong style={{ color: 'var(--camflow-ink)' }}>{c.companyName}</strong></td>
                      <td>{c.jobsCount}</td>
                      <td>{c.drivesCount}</td>
                      <td><strong style={{ color: '#059669' }}>{c.placedCount}</strong></td>
                      <td><strong style={{ color: '#2563eb' }}>₹{c.highestCtc} LPA</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>
    </div>
  );
};
