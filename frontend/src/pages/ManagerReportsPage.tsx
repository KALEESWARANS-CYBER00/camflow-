import React, { useEffect, useState } from 'react';
import { orgAdminApi } from '../services/api';
import { DepartmentReportRow, CompanyReportRow } from '../types';
import { BarChart3 } from 'lucide-react';

export const ManagerReportsPage: React.FC = () => {
  const [deptReports, setDeptReports] = useState<DepartmentReportRow[]>([]);
  const [compReports, setCompReports] = useState<CompanyReportRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([orgAdminApi.getDepartmentReport(), orgAdminApi.getCompanyReport()]).then(
      ([dRes, cRes]) => {
        if (dRes.success && dRes.data) setDeptReports(dRes.data);
        if (cRes.success && cRes.data) setCompReports(cRes.data);
        setLoading(false);
      }
    );
  }, []);

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <BarChart3 size={20} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>
              Placement Analytics & Operational Reports
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            Departmental conversion rates and corporate drive summaries
          </p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--camflow-ink)', marginBottom: '1rem' }}>
          Departmental Placement Summary
        </h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Total Students</th>
                <th>Placed</th>
                <th>Placement Rate</th>
              </tr>
            </thead>
            <tbody>
              {deptReports.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)' }}>
                    No department data available.
                  </td>
                </tr>
              ) : (
                deptReports.map((d, i) => (
                  <tr key={i}>
                    <td><strong>{d.departmentName}</strong></td>
                    <td>{d.totalStudents}</td>
                    <td><strong style={{ color: '#059669' }}>{d.placedStudents}</strong></td>
                    <td>
                      <span className="role-badge" style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669', fontWeight: 800 }}>
                        {d.placementPercentage}%
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
