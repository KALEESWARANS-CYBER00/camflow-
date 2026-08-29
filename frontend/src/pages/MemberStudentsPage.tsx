import React, { useEffect, useState } from 'react';
import { memberApi } from '../services/api';
import { StudentProfile } from '../types';
import { Users, Search, GraduationCap, AlertCircle, RefreshCw, ChevronRight } from 'lucide-react';

const PLACEMENT_BADGE: Record<string, { bg: string; color: string }> = {
  PLACED:      { bg: 'rgba(16,185,129,0.15)',  color: '#10b981' },
  IN_PROCESS:  { bg: 'rgba(250,163,7,0.15)',   color: '#d97706' },
  NOT_PLACED:  { bg: 'rgba(100,116,139,0.15)', color: '#64748b' },
};

export const MemberStudentsPage: React.FC = () => {
  const [students, setStudents]         = useState<StudentProfile[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState('');
  const [search, setSearch]             = useState('');
  const [deptFilter, setDeptFilter]     = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selected, setSelected]         = useState<StudentProfile | null>(null);

  const load = async () => {
    setLoading(true); setError('');
    const res = await memberApi.getStudents().catch(() => null);
    if (res?.success && res.data) setStudents(res.data);
    else setError('Failed to load student directory. Please retry.');
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const departments = Array.from(new Set(students.map(s => s.department).filter(Boolean))) as string[];

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    const matchSearch =
      s.name?.toLowerCase().includes(q) ||
      s.rollNumber?.toLowerCase().includes(q) ||
      s.email?.toLowerCase().includes(q) ||
      s.department?.toLowerCase().includes(q);
    const matchDept   = deptFilter === 'ALL'   || s.department === deptFilter;
    const matchStatus = statusFilter === 'ALL' || s.placementStatus === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  const placed    = students.filter(s => s.placementStatus === 'PLACED').length;
  const inProcess = students.filter(s => s.placementStatus === 'IN_PROCESS').length;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
          <Users size={22} color="var(--camflow-autumn)" />
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Student Directory</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
          View and track eligible candidates under your placement scope — {students.length} total
        </p>
      </div>

      {/* Summary */}
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        {[
          { label: 'Total Students', value: students.length,  color: 'var(--camflow-ink)' },
          { label: 'Placed',         value: placed,            color: '#10b981' },
          { label: 'In Process',     value: inProcess,         color: '#d97706' },
          { label: 'Departments',    value: departments.length, color: 'var(--camflow-autumn)' },
        ].map(m => (
          <div key={m.label} className="card" style={{ padding: '1rem 1.25rem' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.2rem' }}>{m.label}</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: m.color }}>{loading ? '—' : m.value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '0.85rem 1rem', marginBottom: '1.25rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="form-input" placeholder="Search name, roll no, email..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.1rem' }} />
        </div>
        <select className="form-input" style={{ width: 'auto' }} value={deptFilter} onChange={e => setDeptFilter(e.target.value)}>
          <option value="ALL">All Departments ({students.length})</option>
          {departments.map(d => (
            <option key={d} value={d}>{d} ({students.filter(s => s.department === d).length})</option>
          ))}
        </select>
        <select className="form-input" style={{ width: 'auto' }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="ALL">All Statuses</option>
          <option value="PLACED">Placed</option>
          <option value="IN_PROCESS">In Process</option>
          <option value="NOT_PLACED">Not Placed</option>
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', marginBottom: '1rem', borderLeft: '4px solid var(--camflow-oxblood)' }}>
          <AlertCircle size={20} color="var(--camflow-oxblood)" />
          <span style={{ flex: 1, fontSize: '0.9rem' }}>{error}</span>
          <button className="btn btn-secondary btn-sm" onClick={load} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><RefreshCw size={14} /> Retry</button>
        </div>
      )}

      {/* Table / Empty */}
      {loading ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <div style={{ width: '36px', height: '36px', border: '3px solid var(--border-color)', borderTopColor: 'var(--camflow-autumn)', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
          Loading student directory...
        </div>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: '4rem 2rem', textAlign: 'center' }}>
          <GraduationCap size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.4 }} />
          <h3 style={{ color: 'var(--camflow-ink)', marginBottom: '0.5rem' }}>No candidate profiles found.</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {search || deptFilter !== 'ALL' || statusFilter !== 'ALL'
              ? 'Try adjusting your search or filters.'
              : 'No student profiles exist under your organization yet.'}
          </p>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll No.</th>
                <th>Department</th>
                <th>UG CGPA</th>
                <th>Graduation</th>
                <th>Placement Status</th>
                <th style={{ width: '40px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => {
                const badge = PLACEMENT_BADGE[s.placementStatus || 'NOT_PLACED'] || PLACEMENT_BADGE.NOT_PLACED;
                return (
                  <tr key={s.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(s)}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--camflow-ink)' }}>{s.name || '—'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.email || ''}</div>
                    </td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{s.rollNumber || '—'}</td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{s.department || '—'}</td>
                    <td style={{ fontWeight: 700, color: 'var(--camflow-ink)' }}>
                      {s.ugCgpa != null ? s.ugCgpa.toFixed(2) : '—'}
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{s.graduationYear || '—'}</td>
                    <td>
                      <span style={{ background: badge.bg, color: badge.color, padding: '0.2rem 0.65rem', borderRadius: '999px', fontSize: '0.73rem', fontWeight: 700 }}>
                        {s.placementStatus?.replace('_', ' ') || 'Not Placed'}
                      </span>
                    </td>
                    <td><ChevronRight size={16} style={{ color: 'var(--text-muted)' }} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Student detail side-panel */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(3,7,30,0.5)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }} onClick={() => setSelected(null)}>
          <div className="card" style={{ width: '420px', maxWidth: '95vw', height: '100vh', overflowY: 'auto', borderRadius: '0', margin: 0, padding: '1.5rem' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Student Profile</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.2rem' }}>✕</button>
            </div>

            {selected.photoLink && (
              <img src={selected.photoLink} alt={selected.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '1rem', border: '3px solid var(--border-color)' }} />
            )}

            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--camflow-ink)', marginBottom: '0.25rem' }}>{selected.name}</h3>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>{selected.email}</div>

            {[
              { label: 'Roll Number',     value: selected.rollNumber },
              { label: 'Department',      value: selected.department },
              { label: 'Graduation Year', value: selected.graduationYear },
              { label: 'Mobile',          value: selected.mobileNumber },
              { label: 'Gender',          value: selected.gender },
              { label: 'Hosteller/Day',   value: selected.hostelOrDayScholar },
              { label: 'UG CGPA',         value: selected.ugCgpa != null ? selected.ugCgpa.toFixed(2) : null },
              { label: 'PG CGPA',         value: selected.pgCgpa != null ? selected.pgCgpa.toFixed(2) : null },
              { label: 'SSLC %',          value: selected.sslcPercentage != null ? `${selected.sslcPercentage}%` : null },
              { label: 'HSC %',           value: selected.hscPercentage != null ? `${selected.hscPercentage}%` : null },
              { label: 'Placement Status', value: selected.placementStatus },
            ].map(row => row.value != null ? (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', padding: '0.55rem 0', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{row.label}</span>
                <span style={{ fontWeight: 600, color: 'var(--camflow-ink)' }}>{String(row.value)}</span>
              </div>
            ) : null)}

            {selected.skills && selected.skills.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Skills</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selected.skills.map(sk => (
                    <span key={sk} style={{ background: 'rgba(232,93,4,0.1)', color: 'var(--camflow-autumn)', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600 }}>{sk}</span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              {selected.resumeLink && <a href={selected.resumeLink} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">View Resume</a>}
              {selected.linkedin   && <a href={selected.linkedin}   target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">LinkedIn</a>}
              {selected.github     && <a href={selected.github}     target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">GitHub</a>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
