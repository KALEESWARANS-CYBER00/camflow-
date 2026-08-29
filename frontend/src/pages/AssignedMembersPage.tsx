import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../services/api';
import { User } from '../types';
import { Users, UserCheck } from 'lucide-react';

export const AssignedMembersPage: React.FC = () => {
  const { user } = useAuth();
  const [members, setMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.organizationId) {
      userApi.getUsersByOrg(user.organizationId).then((res) => {
        if (res.success && res.data) {
          setMembers(res.data.filter((u) => u.role === 'ORG_MEMBER'));
        }
        setLoading(false);
      });
    }
  }, [user]);

  if (loading) return <div className="page-wrapper"><p>Loading team members...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.8rem' }}>Assigned Placement Team Members</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Organization members managed within this team</p>
      </div>

      <div className="card">
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>Team Roster ({members.length})</h3>

        {members.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>No placement members currently assigned.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>Member Email</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Role</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => (
                  <tr key={m.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 500 }}>{m.email}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span className="role-tag org_member">ORG MEMBER</span>
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span style={{ color: '#34d399', fontSize: '0.8rem', fontWeight: 600 }}>● {m.accountStatus}</span>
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
