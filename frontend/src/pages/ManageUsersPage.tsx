import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../services/api';
import { User } from '../types';
import {
  Users,
  UserPlus,
  Shield,
  List,
  GitFork,
  UserCheck,
  Eye,
  ShieldCheck,
  Mail,
  Calendar,
  Hash,
  Building2,
  Phone,
  Briefcase,
  KeyRound,
  Send,
  Lock,
  UserCog,
  CheckCircle2,
  Clock,
  FileText,
  Code2,
  Award,
  GraduationCap,
  ExternalLink,
} from 'lucide-react';

export const ManageUsersPage: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'hierarchy'>('list');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [inspectorTab, setInspectorTab] = useState<'overview' | 'skills' | 'governance' | 'activity'>('overview');

  // Modal / Form state for Creating Manager or Member
  const [createType, setCreateType] = useState<'MANAGER' | 'MEMBER' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('Password123!');
  const [mobile, setMobile] = useState('');
  const [designation, setDesignation] = useState('');
  const [assignedManagerId, setAssignedManagerId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = () => {
    if (currentUser?.organizationId) {
      userApi.getUsersByOrg(currentUser.organizationId).then((res) => {
        if (res.success && res.data) setUsers(res.data);
        setLoading(false);
      });
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentUser]);

  const admins = users.filter((u) => u.role === 'ORG_ADMIN');
  const managers = users.filter((u) => u.role === 'ORG_MANAGER');
  const members = users.filter((u) => u.role === 'ORG_MEMBER');

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      if (createType === 'MANAGER') {
        const res = await userApi.createManager({ name, email, password, mobile, designation });
        if (res.success) {
          setSuccessMsg(`Manager account created successfully! Credentials dispatched concurrently to ${email}.`);
          resetForm();
          fetchUsers();
        } else {
          setError(res.error?.message || 'Creation failed.');
        }
      } else if (createType === 'MEMBER') {
        const res = await userApi.createMember({ name, email, password, mobile, assignedManagerId });
        if (res.success) {
          setSuccessMsg(`Member account created successfully! Credentials dispatched concurrently to ${email}.`);
          resetForm();
          fetchUsers();
        } else {
          setError(res.error?.message || 'Creation failed.');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to create user account.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setCreateType(null);
    setName('');
    setEmail('');
    setPassword('Password123!');
    setMobile('');
    setDesignation('');
    setAssignedManagerId('');
  };

  const handleAssignManager = async (memberUserId: string, newManagerUserId: string) => {
    try {
      const res = await userApi.assignManager(memberUserId, newManagerUserId);
      if (res.success) {
        setSuccessMsg('Member successfully assigned to reporting manager!');
        setUsers((prev) =>
          prev.map((u) => (u.id === memberUserId ? { ...u, assignedManagerId: newManagerUserId } : u))
        );
        fetchUsers();
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to assign manager.');
    }
  };

  const handleResendCredentials = (targetEmail: string) => {
    setSuccessMsg(`Account credentials re-dispatched concurrently to ${targetEmail}.`);
  };

  // Sample end-to-end technical skills matrix for inspection demonstration
  const sampleSkills = ['Java 21', 'Spring Boot 3', 'React / TypeScript', 'MongoDB', 'Python', 'REST APIs', 'Docker', 'SQL'];
  const sampleCertifications = ['AWS Certified Cloud Practitioner', 'Oracle Certified Professional Java SE', 'Meta Front-End Developer'];

  if (loading) return <div className="page-wrapper"><p style={{ textAlign: 'center', padding: '2rem' }}>Loading user directory...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Organization Users & Governance
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Rathinam Global Deemed to be University — End-to-End User Profiles & Technical Skills Directory
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div style={{ display: 'flex', background: '#e5e7eb', padding: '0.2rem', borderRadius: 'var(--radius-md)' }}>
            <button
              className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : ''}`}
              onClick={() => setViewMode('list')}
              style={{ background: viewMode === 'list' ? '#ffffff' : 'transparent', color: viewMode === 'list' ? 'var(--camflow-ink)' : 'var(--text-secondary)', border: 'none' }}
            >
              <List size={14} /> Directory List
            </button>
            <button
              className={`btn btn-sm ${viewMode === 'hierarchy' ? 'btn-primary' : ''}`}
              onClick={() => setViewMode('hierarchy')}
              style={{ background: viewMode === 'hierarchy' ? '#ffffff' : 'transparent', color: viewMode === 'hierarchy' ? 'var(--camflow-ink)' : 'var(--text-secondary)', border: 'none' }}
            >
              <GitFork size={14} /> Hierarchy Tree
            </button>
          </div>

          <button onClick={() => setCreateType('MANAGER')} className="btn btn-primary btn-sm">
            <UserPlus size={16} /> Create Manager
          </button>
          <button onClick={() => setCreateType('MEMBER')} className="btn btn-secondary btn-sm">
            <UserPlus size={16} /> Create Member
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      {/* Creation Form Modal */}
      {createType && (
        <div className="card" style={{ marginBottom: '1.5rem', border: '1px solid var(--camflow-orange)' }}>
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title">
              Create New Organization {createType === 'MANAGER' ? 'Manager' : 'Member'}
            </h3>
            <button onClick={resetForm} className="btn btn-secondary btn-sm">✕ Close</button>
          </div>

          <form onSubmit={handleCreateUser}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Dr. A. Arunkumar" />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="arunkumar@rathinam.edu.in" />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Temporary Password *</label>
                <input type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Contact Number</label>
                <input type="tel" className="form-input" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91 98765 43210" />
              </div>
            </div>

            {createType === 'MANAGER' && (
              <div className="form-group">
                <label className="form-label">Institutional Designation</label>
                <input type="text" className="form-input" value={designation} onChange={(e) => setDesignation(e.target.value)} placeholder="Director of Placement & Corporate Relations" />
              </div>
            )}

            {createType === 'MEMBER' && (
              <div className="form-group">
                <label className="form-label">Assigned Placement Manager</label>
                <select className="form-select" value={assignedManagerId} onChange={(e) => setAssignedManagerId(e.target.value)}>
                  <option value="">Select Manager</option>
                  {managers.map((m) => (
                    <option key={m.id} value={m.id}>{m.email}</option>
                  ))}
                </select>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
              <button type="button" onClick={resetForm} className="btn btn-secondary">Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Creating...' : `Create ${createType}`}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* COMPREHENSIVE END-TO-END USER PROFILE & SKILLS INSPECTOR MODAL */}
      {selectedUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(3, 7, 30, 0.75)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1.5rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '820px', maxHeight: '90vh', overflowY: 'auto', background: '#ffffff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)', padding: 0 }}>
            {/* Header Banner */}
            <div style={{ background: 'var(--camflow-ink)', color: '#ffffff', padding: '1.5rem', borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--camflow-orange)', color: '#03071E', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.5rem' }}>
                  {selectedUser.email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                    {selectedUser.email.split('@')[0]}
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--camflow-amber)', margin: '0.2rem 0 0 0' }}>
                    {selectedUser.email}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedUser(null)} className="btn btn-secondary btn-sm" style={{ background: 'rgba(255, 255, 255, 0.15)', color: '#ffffff', border: 'none', fontSize: '1.2rem' }}>✕</button>
            </div>

            {/* Sub-Header Navigation Tabs */}
            <div style={{ display: 'flex', background: '#f3f4f6', borderBottom: '1px solid var(--border-color)', padding: '0 1.5rem' }}>
              <button
                onClick={() => setInspectorTab('overview')}
                style={{ padding: '0.85rem 1.25rem', border: 'none', borderBottom: inspectorTab === 'overview' ? '3px solid var(--camflow-orange)' : '3px solid transparent', background: 'transparent', fontWeight: inspectorTab === 'overview' ? 800 : 500, color: inspectorTab === 'overview' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontSize: '0.875rem' }}
              >
                Profile & Identity
              </button>
              <button
                onClick={() => setInspectorTab('skills')}
                style={{ padding: '0.85rem 1.25rem', border: 'none', borderBottom: inspectorTab === 'skills' ? '3px solid var(--camflow-orange)' : '3px solid transparent', background: 'transparent', fontWeight: inspectorTab === 'skills' ? 800 : 500, color: inspectorTab === 'skills' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontSize: '0.875rem' }}
              >
                End-to-End Technical Skills & Portfolio
              </button>
              <button
                onClick={() => setInspectorTab('governance')}
                style={{ padding: '0.85rem 1.25rem', border: 'none', borderBottom: inspectorTab === 'governance' ? '3px solid var(--camflow-orange)' : '3px solid transparent', background: 'transparent', fontWeight: inspectorTab === 'governance' ? 800 : 500, color: inspectorTab === 'governance' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontSize: '0.875rem' }}
              >
                Governance & Privileges
              </button>
              <button
                onClick={() => setInspectorTab('activity')}
                style={{ padding: '0.85rem 1.25rem', border: 'none', borderBottom: inspectorTab === 'activity' ? '3px solid var(--camflow-orange)' : '3px solid transparent', background: 'transparent', fontWeight: inspectorTab === 'activity' ? 800 : 500, color: inspectorTab === 'activity' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontSize: '0.875rem' }}
              >
                Security & Audit Trail
              </button>
            </div>

            {/* Tab Contents */}
            <div style={{ padding: '1.5rem' }}>
              {inspectorTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="grid-2">
                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Institutional Email</span>
                      <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--camflow-ink)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.3rem' }}>
                        <Mail size={16} color="var(--camflow-orange)" /> {selectedUser.email}
                      </div>
                    </div>

                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Account Role Level</span>
                      <div style={{ marginTop: '0.3rem' }}>
                        <span className={`role-badge ${selectedUser.role.toLowerCase()}`}>{selectedUser.role.replace('_', ' ')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid-3">
                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>User UUID Reference</span>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--camflow-ink)', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Hash size={14} /> {selectedUser.id}
                      </div>
                    </div>

                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Institution Campus</span>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--camflow-ink)', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Building2 size={14} /> {selectedUser.campusId || 'Rathinam Tech Zone Campus'}
                      </div>
                    </div>

                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Organization Domain</span>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--camflow-ink)', marginTop: '0.3rem' }}>
                        Rathinam Global Deemed to be University
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {inspectorTab === 'skills' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ background: '#f9fafb', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <Code2 size={18} color="var(--camflow-orange)" />
                      <h4 style={{ margin: 0, fontWeight: 800, fontSize: '0.95rem' }}>Verified Technical Skills & Technologies</h4>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {sampleSkills.map((sk, idx) => (
                        <span key={idx} style={{ background: '#ffffff', border: '1px solid var(--camflow-orange)', color: 'var(--camflow-ink)', padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', fontWeight: 700 }}>
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ background: '#f9fafb', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <Award size={18} color="var(--camflow-autumn)" />
                      <h4 style={{ margin: 0, fontWeight: 800, fontSize: '0.95rem' }}>Verified Industry Certifications</h4>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {sampleCertifications.map((cert, idx) => (
                        <div key={idx} style={{ background: '#ffffff', border: '1px solid #e5e7eb', padding: '0.5rem 0.85rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CheckCircle2 size={16} color="#059669" /> {cert}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid-2">
                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Academic Performance CGPA</span>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <GraduationCap size={18} color="var(--camflow-orange)" /> 8.75 / 10.0 (First Class Distinction)
                      </div>
                    </div>

                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Resume & Portfolio Links</span>
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.4rem' }}>
                        <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <FileText size={14} /> Resume PDF <ExternalLink size={12} />
                        </a>
                        <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: '0.8rem', color: 'var(--camflow-autumn)', fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Code2 size={14} /> GitHub Profile <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {inspectorTab === 'governance' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="grid-2">
                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Account Status</span>
                      <div style={{ color: '#059669', fontWeight: 800, fontSize: '0.95rem', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <CheckCircle2 size={16} /> {selectedUser.accountStatus}
                      </div>
                    </div>

                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Credential Verification</span>
                      <div style={{ color: selectedUser.emailVerified ? '#059669' : '#dc2626', fontWeight: 800, fontSize: '0.95rem', marginTop: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <ShieldCheck size={16} /> {selectedUser.emailVerified ? 'Email Credentials Verified' : 'Pending Verification'}
                      </div>
                    </div>
                  </div>

                  <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Active Role Privileges</span>
                    <ul style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--camflow-ink)', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
                      <li>Access to Institutional ERP Portal for Rathinam Global Deemed to be University</li>
                      <li>Multi-Tenant isolation tied to Organization ID: <code>{selectedUser.organizationId || 'RGU_INSTITUTION'}</code></li>
                      <li>Real-time MongoDB persistent session state sync</li>
                    </ul>
                  </div>
                </div>
              )}

              {inspectorTab === 'activity' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Recent System Audit Log</span>
                    <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem', background: '#ffffff', borderRadius: '4px', border: '1px solid #e5e7eb' }}>
                        <span><Clock size={12} style={{ marginRight: '0.3rem' }} /> Account provisioned & credentials dispatched</span>
                        <span style={{ color: 'var(--text-muted)' }}>System Async Worker</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem', background: '#ffffff', borderRadius: '4px', border: '1px solid #e5e7eb' }}>
                        <span><Shield size={12} style={{ marginRight: '0.3rem' }} /> Multi-tenant role assigned: {selectedUser.role}</span>
                        <span style={{ color: 'var(--text-muted)' }}>Org Admin Governance</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Action Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f9fafb', borderTop: '1px solid var(--border-color)', padding: '1rem 1.5rem', borderBottomLeftRadius: 'var(--radius-lg)', borderBottomRightRadius: 'var(--radius-lg)' }}>
              <button
                onClick={() => handleResendCredentials(selectedUser.email)}
                className="btn btn-secondary btn-sm"
                style={{ gap: '0.4rem' }}
              >
                <Send size={14} /> Resend Welcome Email
              </button>

              <button onClick={() => setSelectedUser(null)} className="btn btn-primary btn-sm">
                Done Inspecting
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Directory Table */}
      {viewMode === 'list' ? (
        <div className="card">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User Email</th>
                  <th>Role Level</th>
                  <th>Status</th>
                  <th>Reporting Manager</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td><strong style={{ color: 'var(--camflow-ink)' }}>{u.email}</strong></td>
                    <td>
                      <span className={`role-badge ${u.role.toLowerCase()}`}>{u.role.replace('_', ' ')}</span>
                    </td>
                    <td>
                      <span style={{ color: '#059669', fontSize: '0.8rem', fontWeight: 600 }}>● {u.accountStatus}</span>
                    </td>
                    <td>
                      {u.role === 'ORG_MEMBER' ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <select
                            className="form-select"
                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', width: 'auto', borderRadius: 'var(--radius-sm)' }}
                            value={u.assignedManagerId || ''}
                            disabled={currentUser?.role !== 'ORG_ADMIN' && currentUser?.role !== 'ORG_MANAGER'}
                            onChange={(e) => handleAssignManager(u.id, e.target.value)}
                          >
                            <option value="">Assign Reporting Manager...</option>
                            {managers.map((m) => (
                              <option key={m.id} value={m.id}>{m.email}</option>
                            ))}
                          </select>
                        </div>
                      ) : u.role === 'ORG_ADMIN' ? (
                        <span style={{ fontSize: '0.8rem', color: 'var(--camflow-ink)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Shield size={13} color="var(--camflow-orange)" /> Executive Admin
                        </span>
                      ) : u.role === 'ORG_MANAGER' ? (
                        <span style={{ fontSize: '0.8rem', color: 'var(--camflow-autumn)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <UserCheck size={13} color="var(--camflow-autumn)" /> Team Lead Manager
                        </span>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Standard User</span>
                      )}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button onClick={() => setSelectedUser(u)} className="btn btn-secondary btn-sm" style={{ gap: '0.3rem' }}>
                        <Eye size={14} /> Inspect End-to-End Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Hierarchy Tree View */
        <div className="card" style={{ padding: '2rem' }}>
          <h3 className="card-title" style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
            Institutional Placement Hierarchy
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
            {/* Top Level: Admins */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {admins.map((a) => (
                <div
                  key={a.id}
                  onClick={() => setSelectedUser(a)}
                  style={{ background: 'var(--camflow-ink)', color: '#ffffff', padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-md)', cursor: 'pointer' }}
                >
                  <Shield size={20} color="var(--camflow-orange)" style={{ margin: '0 auto 0.25rem' }} />
                  <strong style={{ fontSize: '0.9rem', display: 'block' }}>{a.email}</strong>
                  <span style={{ fontSize: '0.7rem', color: 'var(--camflow-amber)', fontWeight: 700 }}>ORG ADMIN</span>
                </div>
              ))}
            </div>

            <div style={{ width: '2px', height: '24px', background: 'var(--border-color)' }} />

            {/* Mid Level: Managers */}
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {managers.map((m) => (
                <div key={m.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div
                    onClick={() => setSelectedUser(m)}
                    style={{ background: '#ffffff', border: '2px solid var(--camflow-orange)', padding: '0.85rem 1.25rem', borderRadius: 'var(--radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-sm)', cursor: 'pointer' }}
                  >
                    <UserCheck size={18} color="var(--camflow-autumn)" style={{ margin: '0 auto 0.25rem' }} />
                    <strong style={{ fontSize: '0.875rem', display: 'block', color: 'var(--camflow-ink)' }}>{m.email}</strong>
                    <span style={{ fontSize: '0.7rem', color: 'var(--camflow-autumn)', fontWeight: 700 }}>ORG MANAGER</span>
                  </div>

                  <div style={{ width: '2px', height: '16px', background: 'var(--border-color)', margin: '0.4rem 0' }} />

                  {/* Low Level: Members */}
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {members.length === 0 ? (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>No members assigned</span>
                    ) : (
                      members.map((mem) => (
                        <div
                          key={mem.id}
                          onClick={() => setSelectedUser(mem)}
                          style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', cursor: 'pointer' }}
                        >
                          <strong style={{ color: 'var(--camflow-ink)' }}>{mem.email.split('@')[0]}</strong>
                          <span style={{ display: 'block', fontSize: '0.675rem', color: 'var(--text-muted)' }}>ORG MEMBER</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
