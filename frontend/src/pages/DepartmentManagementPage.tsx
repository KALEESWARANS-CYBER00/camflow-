import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { departmentApi, orgAdminApi } from '../services/api';
import { Department, Program } from '../types';
import { Building2, Plus, Edit2, CheckCircle, XCircle, Search, Layers, GraduationCap } from 'lucide-react';

export const DepartmentManagementPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'departments' | 'programs'>('departments');
  const [departments, setDepartments] = useState<Department[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  // Department Modal State
  const [showDeptModal, setShowDeptModal] = useState(false);
  const [editingDeptId, setEditingDeptId] = useState<string | null>(null);
  const [facultyName, setFacultyName] = useState('Faculty of Engineering & Technology');
  const [departmentName, setDepartmentName] = useState('');
  const [code, setCode] = useState('');

  // Program Modal State
  const [showProgModal, setShowProgModal] = useState(false);
  const [progDepartmentName, setProgDepartmentName] = useState('');
  const [programName, setProgramName] = useState('');
  const [degree, setDegree] = useState('B.Tech');
  const [durationYears, setDurationYears] = useState(4);
  const [graduationYear, setGraduationYear] = useState(2026);

  const fetchData = async () => {
    if (!user?.organizationId) return;
    setLoading(true);
    setError('');
    try {
      const [deptRes, progRes] = await Promise.all([
        departmentApi.getAllDepartments(user.organizationId),
        orgAdminApi.getPrograms(),
      ]);
      if (deptRes.success && deptRes.data) setDepartments(deptRes.data);
      if (progRes.success && progRes.data) setPrograms(progRes.data);
    } catch (err: any) {
      setError('Failed to load academic structure from database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleSaveDept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.organizationId) return;

    if (editingDeptId) {
      await departmentApi.updateDepartment(user.organizationId, editingDeptId, { facultyName, departmentName, code });
    } else {
      await departmentApi.createDepartment(user.organizationId, { facultyName, departmentName, code, active: true });
    }
    setShowDeptModal(false);
    fetchData();
  };

  const handleSaveProg = async (e: React.FormEvent) => {
    e.preventDefault();
    await orgAdminApi.createProgram({
      departmentName: progDepartmentName,
      programName,
      degree,
      durationYears,
      graduationYear,
    });
    setShowProgModal(false);
    fetchData();
  };

  const handleToggleDeptStatus = async (deptId: string) => {
    if (!user?.organizationId) return;
    await departmentApi.toggleStatus(user.organizationId, deptId);
    fetchData();
  };

  const filteredDepts = departments.filter((d) =>
    d.departmentName.toLowerCase().includes(search.toLowerCase()) ||
    d.code.toLowerCase().includes(search.toLowerCase())
  );

  const filteredProgs = programs.filter((p) =>
    p.programName.toLowerCase().includes(search.toLowerCase()) ||
    p.departmentName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Academic Governance: Departments & Programs
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Rathinam Global Deemed to be University — Faculties, Departments & Degree Programs
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {activeTab === 'departments' ? (
            <button onClick={() => { setEditingDeptId(null); setShowDeptModal(true); }} className="btn btn-primary">
              <Plus size={18} /> Add Department
            </button>
          ) : (
            <button onClick={() => setShowProgModal(true)} className="btn btn-primary">
              <Plus size={18} /> Add Degree Program
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
        <button
          className={`btn ${activeTab === 'departments' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTab('departments')}
        >
          <Layers size={16} /> Academic Departments ({departments.length})
        </button>
        <button
          className={`btn ${activeTab === 'programs' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTab('programs')}
        >
          <GraduationCap size={16} /> Degree Programs ({programs.length})
        </button>
      </div>

      {/* Search Bar */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '0.75rem 1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            className="form-input"
            style={{ border: 'none', padding: '0.4rem', fontSize: '0.9rem' }}
            placeholder={activeTab === 'departments' ? 'Search departments or codes...' : 'Search degree programs...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Main Table */}
      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--text-secondary)', padding: '2rem', textAlign: 'center' }}>Loading academic structure...</p>
        ) : activeTab === 'departments' ? (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Faculty</th>
                  <th>Department Name</th>
                  <th>Code</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDepts.map((dept) => (
                  <tr key={dept.id}>
                    <td><strong style={{ fontSize: '0.85rem' }}>{dept.facultyName}</strong></td>
                    <td>{dept.departmentName}</td>
                    <td><span style={{ fontFamily: 'monospace', fontWeight: 700, background: '#f3f4f6', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{dept.code}</span></td>
                    <td>
                      <span className={`status-badge ${dept.active ? 'approved' : 'rejected'}`}>
                        {dept.active ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        onClick={() => handleToggleDeptStatus(dept.id)}
                        className={`btn btn-sm ${dept.active ? 'btn-danger' : 'btn-primary'}`}
                      >
                        {dept.active ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Program Name</th>
                  <th>Department</th>
                  <th>Degree</th>
                  <th>Duration</th>
                  <th>Graduation Year</th>
                </tr>
              </thead>
              <tbody>
                {filteredProgs.map((p) => (
                  <tr key={p.id}>
                    <td><strong style={{ color: 'var(--camflow-ink)' }}>{p.programName}</strong></td>
                    <td>{p.departmentName}</td>
                    <td><span className="role-badge student">{p.degree}</span></td>
                    <td>{p.durationYears} Years</td>
                    <td><strong style={{ color: 'var(--camflow-ochre)' }}>Batch {p.graduationYear}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Dept Modal */}
      {showDeptModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(3,7,30,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '1.5rem' }}>
            <h3 className="card-title" style={{ marginBottom: '1rem' }}>Add Academic Department</h3>
            <form onSubmit={handleSaveDept}>
              <div className="form-group">
                <label className="form-label">Faculty</label>
                <input type="text" className="form-input" required value={facultyName} onChange={(e) => setFacultyName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Department Name</label>
                <input type="text" className="form-input" required placeholder="e.g. Department of Computer Science & Engineering" value={departmentName} onChange={(e) => setDepartmentName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Department Code</label>
                <input type="text" className="form-input" required placeholder="e.g. CSE" value={code} onChange={(e) => setCode(e.target.value)} />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowDeptModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Department</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Prog Modal */}
      {showProgModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(3,7,30,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '1.5rem' }}>
            <h3 className="card-title" style={{ marginBottom: '1rem' }}>Add Degree Program</h3>
            <form onSubmit={handleSaveProg}>
              <div className="form-group">
                <label className="form-label">Department</label>
                <select className="form-select" required onChange={(e) => setProgDepartmentName(e.target.value)}>
                  <option value="">Select Department...</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.departmentName}>{d.departmentName}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Program Name</label>
                <input type="text" className="form-input" required placeholder="e.g. B.Tech Computer Science & Engineering" value={programName} onChange={(e) => setProgramName(e.target.value)} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Degree Type</label>
                  <select className="form-select" value={degree} onChange={(e) => setDegree(e.target.value)}>
                    <option value="B.Tech">B.Tech</option>
                    <option value="M.Tech">M.Tech</option>
                    <option value="B.Sc">B.Sc</option>
                    <option value="M.Sc">M.Sc</option>
                    <option value="MBA">MBA</option>
                    <option value="MCA">MCA</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Graduation Batch</label>
                  <input type="number" className="form-input" value={graduationYear} onChange={(e) => setGraduationYear(parseInt(e.target.value))} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowProgModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Degree Program</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
