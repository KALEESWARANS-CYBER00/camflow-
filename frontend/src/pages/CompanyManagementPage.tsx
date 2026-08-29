import React, { useEffect, useState } from 'react';
import { orgAdminApi } from '../services/api';
import { Company } from '../types';
import { Building, Search, Globe, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export const CompanyManagementPage: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchCompanies = () => {
    setLoading(true);
    orgAdminApi.getCompanies().then((res) => {
      if (res.success && res.data) setCompanies(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const filtered = companies.filter(
    (c) =>
      c.companyName.toLowerCase().includes(search.toLowerCase()) ||
      c.industry.toLowerCase().includes(search.toLowerCase()) ||
      c.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Corporate Placement Partners
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            View-only inspection of corporate placement partners and sensitive engagement statuses across Rathinam Global Deemed to be University
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-md)', width: '280px' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search corporate partners..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.85rem' }}
          />
        </div>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)', padding: '1rem', textAlign: 'center' }}>Loading corporate partners database...</p>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <Building size={42} color="var(--camflow-orange)" style={{ margin: '0 auto 0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>No Corporate Partners Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Corporate accounts are created and managed by Organization Managers.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company Name</th>
                  <th>Industry</th>
                  <th>Location</th>
                  <th>Contact Email</th>
                  <th>Engagement Status</th>
                  <th>Created By</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <strong style={{ color: 'var(--camflow-ink)', fontSize: '0.95rem' }}>{c.companyName}</strong>
                      {c.website && (
                        <a href={c.website} target="_blank" rel="noreferrer" style={{ fontSize: '0.75rem', color: 'var(--camflow-ochre)', display: 'block' }}>
                          {c.website} ↗
                        </a>
                      )}
                    </td>
                    <td>{c.industry}</td>
                    <td>{c.location}</td>
                    <td>{c.contactEmail}</td>
                    <td>
                      <span className={`status-badge ${c.status.toLowerCase()}`}>{c.status}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {c.createdByName || 'Placement Manager'}
                      </span>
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
