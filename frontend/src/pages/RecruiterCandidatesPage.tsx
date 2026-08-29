import React, { useEffect, useState } from 'react';
import { recruiterApi } from '../services/api';
import { StudentProfile } from '../types';
import { Link } from 'react-router-dom';
import { Users, Search, Eye, GraduationCap, Award } from 'lucide-react';

export const RecruiterCandidatesPage: React.FC = () => {
  const [candidates, setCandidates] = useState<StudentProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    recruiterApi.getCandidates()
      .then((res) => {
        if (res.success && res.data) {
          setCandidates(res.data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = candidates.filter((c) => {
    const name = c.fullName || c.name || '';
    const roll = c.rollNumber || '';
    const dept = c.department || c.academicDetails?.department || '';
    return name.toLowerCase().includes(search.toLowerCase()) ||
           roll.toLowerCase().includes(search.toLowerCase()) ||
           dept.toLowerCase().includes(search.toLowerCase());
  });

  if (loading) return <div className="page-wrapper"><div className="loading-spinner">Loading Candidate Pool...</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>Authorized Candidate Directory</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Candidates who have applied to your corporate job postings</p>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            style={{ paddingLeft: '2.4rem' }}
            placeholder="Search by candidate name, roll number, or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty-state">No candidates found</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.2rem' }}>
          {filtered.map((c) => {
            const candidateId = c.userId || c.id;
            return (
              <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{
                      width: '48px', height: '48px', borderRadius: '50%', background: 'var(--camflow-autumn)', color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.2rem'
                    }}>
                      {(c.fullName || c.name || 'S').charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>{c.fullName || c.name || 'Student Candidate'}</h3>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Roll: {c.rollNumber || 'N/A'}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <GraduationCap size={14} /> {c.department || c.academicDetails?.department || 'Computer Science'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Award size={14} /> CGPA: {c.cgpa ?? c.academicDetails?.cgpa ?? 8.2} / 10.0
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: '0.8rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
                  <Link to={`/recruiter/candidates/${candidateId}`} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
                    <Eye size={14} /> Candidate Profile
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
