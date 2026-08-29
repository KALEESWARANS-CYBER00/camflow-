import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../services/api';
import { User, UserRole } from '../types';
import { Users, UserPlus, Shield, UserCheck, CheckCircle } from 'lucide-react';

export const ManageUsersPage: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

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

  const managers = users.filter((u) => u.role === 'ORG_MANAGER');

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      if (createType === 'MANAGER') {
        const res = await userApi.createManager({ name, email, password, mobile, designation });
        if (res.success) {
          setSuccessMsg(`Manager ${email} created successfully!`);
          resetForm();
          fetchUsers();
        } else {
          setError(res.error?.message || 'Creation failed.');
        }
      } else if (createType === 'MEMBER') {
        const res = await userApi.createMember({ name, email, password, mobile, assignedManagerId });
        if (res.success) {
          setSuccessMsg(`Member ${email} created successfully!`);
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
        setSuccessMsg('Member successfully assigned to manager!');
        fetchUsers();
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Failed to assign manager.');
    }
  };

  if (loading) return <div className="page-wrapper"><p>Loading user management...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Manage Organization Users</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Hierarchical placement staff and role assignments</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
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

      {/* Creation Modal / Inline Form */}
      {createType && (
        <div className="card" style={{ marginBottom: '2rem', border: '1px solid var(--accent-primary)' }}>
          <div className="card-header">
            <h3 className="card-title">
              Create New Organization {createType === 'MANAGER' ? 'Manager' : 'Member'}
            </h3>
            <button onClick={resetForm} className="btn btn-secondary btn-sm">✕ Close</button>
          </div>

          <form onSubmit={handleCreateUser}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Password *</label>
                <input type="password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Number</label>
                <input type="tel" className="form-input" value={mobile} onChange={(e) => setMobile(e.target.value)} />
              </div>
            </div>

            {createType === 'MANAGER' && (
              <div className="form-group">
                <label className="form-label">Designation</label>
                <input type="text" className="form-input" value={designation} onChange={(e) => setDesignation(e.target.value)} placeholder="Senior Placement Officer" />
              </div>
            )}

            {createType === 'MEMBER' && (
              <div className="form-group">
                <label className="form-label">Assigned Organization Manager</label>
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

      {/* Users Table */}
      <div className="card">
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>All Organization Accounts ({users.length})</h3>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>User Email</th>
                <th style={{ padding: '0.75rem 1rem' }}>Role</th>
                <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem' }}>Actions / Assignment</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 500 }}>{u.email}</td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span className={`role-tag ${u.role.toLowerCase()}`}>
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ color: '#34d399', fontSize: '0.8rem', fontWeight: 600 }}>
                      ● {u.accountStatus}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 1rem' }}>
                    {u.role === 'ORG_MEMBER' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Assign Manager:</span>
                        <select
                          className="form-select"
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', width: 'auto' }}
                          onChange={(e) => handleAssignManager(u.id, e.target.value)}
                        >
                          <option value="">Choose Manager...</option>
                          {managers.map((m) => (
                            <option key={m.id} value={m.id}>{m.email}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
