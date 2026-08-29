import React, { useEffect, useState } from 'react';
import { memberApi } from '../services/api';
import { Company } from '../types';
import { Building, Plus, Search, X, Globe, Mail, Phone, MapPin, AlertCircle, RefreshCw } from 'lucide-react';

const STATUS_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  COLD: { bg: 'rgba(100,116,139,0.15)', color: '#64748b', label: 'Cold' },
  WARM: { bg: 'rgba(248,160,6,0.15)', color: '#d97706', label: 'Warm' },
  HARD: { bg: 'rgba(220,47,2,0.15)', color: '#DC2F02', label: 'Hard' },
  DRIVE_COMPLETED: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', label: 'Drive Completed' },
};

const EMPTY_FORM: Partial<Company> = {
  companyName: '', industry: '', website: '', contactEmail: '',
  contactPhone: '', location: '', status: 'COLD',
};

export const MemberCompaniesPage: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<Partial<Company>>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const load = async () => {
    setLoading(true); setError('');
    const res = await memberApi.getCompanies().catch(() => null);
    if (res?.success && res.data) setCompanies(res.data);
    else setError('Failed to load companies. Please retry.');
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const filtered = companies.filter(c => {
    const matchSearch = c.companyName?.toLowerCase().includes(search.toLowerCase()) ||
      c.location?.toLowerCase().includes(search.toLowerCase()) ||
      c.industry?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyName?.trim()) { setFormError('Company name is required.'); return; }
    setSaving(true); setFormError('');
    const res = await memberApi.createCompany(form).catch(() => null);
    if (res?.success && res.data) {
      setCompanies(prev => [res.data!, ...prev]);
      setShowModal(false); setForm(EMPTY_FORM);
    } else {
      setFormError(res?.error?.message || 'Failed to create company.');
    }
    setSaving(false);
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
            <Building size={22} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Partner Companies</h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            Manage recruiting partners and drive engagements — {companies.length} total
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Plus size={18} /> Add Company
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '0.85rem 1rem', marginBottom: '1.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="form-input"
            placeholder="Search by name, location, industry..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: '2.2rem' }}
          />
        </div>
        <select className="form-input" style={{ width: 'auto' }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="ALL">All Statuses</option>
          <option value="COLD">Cold</option>
          <option value="WARM">Warm</option>
          <option value="HARD">Hard</option>
          <option value="DRIVE_COMPLETED">Drive Completed</option>
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', marginBottom: '1rem', borderLeft: '4px solid var(--camflow-oxblood)' }}>
          <AlertCircle size={20} color="var(--camflow-oxblood)" />
          <span style={{ flex: 1, color: 'var(--camflow-ink)', fontSize: '0.9rem' }}>{error}</span>
          <button className="btn btn-secondary btn-sm" onClick={load} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <RefreshCw size={14} /> Retry
          </button>
        </div>
      )}

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <div style={{ width: '36px', height: '36px', border: '3px solid var(--border-color)', borderTopColor: 'var(--camflow-autumn)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
            Loading companies...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
            <Building size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
            <h3 style={{ color: 'var(--camflow-ink)', marginBottom: '0.5rem' }}>{search || statusFilter !== 'ALL' ? 'No companies match your filters' : 'No companies yet'}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
              {search || statusFilter !== 'ALL' ? 'Try adjusting your search or filter.' : 'Add your first recruiting partner to begin managing placement drives.'}
            </p>
            {(!search && statusFilter === 'ALL') && (
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                <Plus size={16} /> Add First Company
              </button>
            )}
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Industry</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => {
                const badge = STATUS_COLORS[c.status] || STATUS_COLORS.COLD;
                return (
                  <tr key={c.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--camflow-ink)' }}>{c.companyName}</div>
                      {c.website && (
                        <a href={c.website} target="_blank" rel="noreferrer" style={{ fontSize: '0.75rem', color: 'var(--camflow-autumn)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                          <Globe size={11} /> {c.website}
                        </a>
                      )}
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{c.industry || '—'}</td>
                    <td>
                      {c.location && <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}><MapPin size={13} />{c.location}</span>}
                    </td>
                    <td>
                      {c.contactEmail && <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}><Mail size={12} />{c.contactEmail}</div>}
                      {c.contactPhone && <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}><Phone size={12} />{c.contactPhone}</div>}
                    </td>
                    <td>
                      <span style={{ background: badge.bg, color: badge.color, padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600 }}>
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Company Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(3,7,30,0.65)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '540px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Add Partner Company</h2>
              <button onClick={() => { setShowModal(false); setForm(EMPTY_FORM); setFormError(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={22} />
              </button>
            </div>

            {formError && <div className="alert alert-error" style={{ marginBottom: '1rem' }}>{formError}</div>}

            <form onSubmit={handleCreate}>
              <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Company Name *</label>
                  <input className="form-input" required value={form.companyName || ''} onChange={e => setForm(p => ({ ...p, companyName: e.target.value }))} placeholder="e.g. TCS" />
                </div>
                <div className="form-group">
                  <label className="form-label">Industry</label>
                  <input className="form-input" value={form.industry || ''} onChange={e => setForm(p => ({ ...p, industry: e.target.value }))} placeholder="e.g. IT Services" />
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input className="form-input" value={form.location || ''} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} placeholder="e.g. Chennai, India" />
                </div>
                <div className="form-group">
                  <label className="form-label">Website</label>
                  <input className="form-input" type="url" value={form.website || ''} onChange={e => setForm(p => ({ ...p, website: e.target.value }))} placeholder="https://" />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Email</label>
                  <input className="form-input" type="email" value={form.contactEmail || ''} onChange={e => setForm(p => ({ ...p, contactEmail: e.target.value }))} placeholder="hr@company.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Phone</label>
                  <input className="form-input" value={form.contactPhone || ''} onChange={e => setForm(p => ({ ...p, contactPhone: e.target.value }))} placeholder="+91 99999 00000" />
                </div>
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Status</label>
                  <select className="form-input" value={form.status || 'COLD'} onChange={e => setForm(p => ({ ...p, status: e.target.value as Company['status'] }))}>
                    <option value="COLD">Cold</option>
                    <option value="WARM">Warm</option>
                    <option value="HARD">Hard</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => { setShowModal(false); setForm(EMPTY_FORM); setFormError(''); }}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : 'Create Company'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
