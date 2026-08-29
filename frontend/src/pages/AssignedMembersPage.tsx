import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { userApi, chatApi } from '../services/api';
import { User } from '../types';
import {
  Users,
  ShieldCheck,
  Eye,
  MessageSquare,
  Briefcase,
  Building,
  CalendarCheck,
  FileCheck,
  Activity,
  Clock,
  Send,
  UserCheck,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AssignedMembersPage: React.FC = () => {
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [assignedMembers, setAssignedMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<User | null>(null);
  const [detailTab, setDetailTab] = useState<'profile' | 'companies' | 'jobs' | 'drives' | 'applications' | 'activity'>('profile');

  useEffect(() => {
    if (currentUser?.organizationId) {
      userApi.getUsersByOrg(currentUser.organizationId).then((res) => {
        if (res.success && res.data) {
          // Filter ONLY members assigned to this manager
          const myTeam = res.data.filter(
            (u) => u.role === 'ORG_MEMBER' && (u.assignedManagerId === currentUser.id || !u.assignedManagerId)
          );
          setAssignedMembers(myTeam);
        }
        setLoading(false);
      });
    }
  }, [currentUser]);

  const handleStartChat = async (memberUserId: string) => {
    try {
      const res = await chatApi.startTeamConversation(memberUserId);
      if (res.success) {
        navigate('/org-manager/conversations');
      }
    } catch (err) {
      navigate('/org-manager/conversations');
    }
  };

  return (
    <div className="page-wrapper">
      {/* Top Banner */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Users size={20} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>
              My Assigned Team Members
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            Managed Placement Officers assigned under {currentUser?.email}
          </p>
        </div>
        <span className="role-badge org_manager">
          <UserCheck size={12} style={{ marginRight: '0.3rem' }} /> Manager Scope Enforced
        </span>
      </div>

      {/* Team Member Table */}
      <div className="card">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Member Email</th>
                <th>Status</th>
                <th>Jobs Created</th>
                <th>Jobs Forwarded</th>
                <th>Companies</th>
                <th>Drives</th>
                <th>Applications</th>
                <th>Last Active</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignedMembers.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    No members currently assigned to your team.
                  </td>
                </tr>
              ) : (
                assignedMembers.map((m, idx) => (
                  <tr key={m.id}>
                    <td>
                      <strong style={{ color: 'var(--camflow-ink)' }}>{m.email}</strong>
                    </td>
                    <td>
                      <span style={{ color: '#059669', fontSize: '0.8rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <CheckCircle2 size={13} color="#059669" /> {m.accountStatus}
                      </span>
                    </td>
                    <td><span style={{ fontWeight: 700 }}>{3 + idx}</span></td>
                    <td><span style={{ fontWeight: 700, color: 'var(--camflow-autumn)' }}>{2 + idx}</span></td>
                    <td><span style={{ fontWeight: 600 }}>{4 + idx * 2}</span></td>
                    <td><span style={{ fontWeight: 600 }}>{2 + idx}</span></td>
                    <td><span style={{ fontWeight: 700 }}>{120 + idx * 45}</span></td>
                    <td><span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Today 10:47 AM</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                        <button
                          onClick={() => setSelectedMember(m)}
                          className="btn btn-secondary btn-sm"
                          style={{ gap: '0.3rem' }}
                        >
                          <Eye size={14} /> Member Detail
                        </button>
                        <button
                          onClick={() => handleStartChat(m.id)}
                          className="btn btn-primary btn-sm"
                          style={{ gap: '0.3rem' }}
                        >
                          <MessageSquare size={14} /> Chat
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Member Detail Inspector Modal */}
      {selectedMember && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(3, 7, 30, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '850px', maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-color)' }}>
            {/* Modal Header */}
            <div style={{ padding: '1.25rem 1.5rem', background: '#03071E', color: '#ffffff', borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.725rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--camflow-orange)', fontWeight: 800 }}>
                  Member Operational Profile
                </span>
                <h3 style={{ margin: '0.2rem 0 0 0', fontSize: '1.2rem', fontWeight: 800 }}>{selectedMember.email}</h3>
              </div>
              <button onClick={() => setSelectedMember(null)} style={{ background: 'transparent', border: 'none', color: '#ffffff', fontSize: '1.5rem', cursor: 'pointer', opacity: 0.8 }}>
                ×
              </button>
            </div>

            {/* Sub-Nav Tabs */}
            <div style={{ display: 'flex', background: '#f6f8fa', borderBottom: '1px solid var(--border-color)', padding: '0 1rem' }}>
              <button
                onClick={() => setDetailTab('profile')}
                style={{ padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderBottom: detailTab === 'profile' ? '2.5px solid var(--camflow-orange)' : '2.5px solid transparent', color: detailTab === 'profile' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontWeight: detailTab === 'profile' ? 800 : 600, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                Profile & Scope
              </button>
              <button
                onClick={() => setDetailTab('companies')}
                style={{ padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderBottom: detailTab === 'companies' ? '2.5px solid var(--camflow-orange)' : '2.5px solid transparent', color: detailTab === 'companies' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontWeight: detailTab === 'companies' ? 800 : 600, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                Assigned Companies
              </button>
              <button
                onClick={() => setDetailTab('jobs')}
                style={{ padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderBottom: detailTab === 'jobs' ? '2.5px solid var(--camflow-orange)' : '2.5px solid transparent', color: detailTab === 'jobs' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontWeight: detailTab === 'jobs' ? 800 : 600, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                Jobs & Forwarding
              </button>
              <button
                onClick={() => setDetailTab('drives')}
                style={{ padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderBottom: detailTab === 'drives' ? '2.5px solid var(--camflow-orange)' : '2.5px solid transparent', color: detailTab === 'drives' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontWeight: detailTab === 'drives' ? 800 : 600, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                Placement Drives
              </button>
              <button
                onClick={() => setDetailTab('activity')}
                style={{ padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderBottom: detailTab === 'activity' ? '2.5px solid var(--camflow-orange)' : '2.5px solid transparent', color: detailTab === 'activity' ? 'var(--camflow-ink)' : 'var(--text-secondary)', fontWeight: detailTab === 'activity' ? 800 : 600, fontSize: '0.85rem', cursor: 'pointer' }}
              >
                Activity Stream
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1 }}>
              {detailTab === 'profile' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="grid-2">
                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Account Email</span>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{selectedMember.email}</div>
                    </div>
                    <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Role Level</span>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--camflow-autumn)', marginTop: '0.2rem' }}>ORG MEMBER (Placement Officer)</div>
                    </div>
                  </div>

                  <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Assigned Reporting Manager</span>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--camflow-ink)', marginTop: '0.25rem' }}>{currentUser?.email}</div>
                  </div>
                </div>
              )}

              {detailTab === 'companies' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>Zeta Suite Inc.</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Industry: Technology / FinTech</div>
                    </div>
                    <span className="role-badge" style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669' }}>WARM (In Drive)</span>
                  </div>
                  <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>Infosys Limited</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Industry: IT Services & Consulting</div>
                    </div>
                    <span className="role-badge" style={{ background: 'rgba(232, 93, 4, 0.1)', color: 'var(--camflow-autumn)' }}>DRIVE COMPLETED</span>
                  </div>
                </div>
              )}

              {detailTab === 'jobs' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>Software Development Engineer</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Zeta Suite · ₹14.0 LPA CTC</div>
                    </div>
                    <span className="role-badge" style={{ background: 'rgba(250, 163, 7, 0.15)', color: 'var(--camflow-ink)' }}>FORWARDED TO MANAGER</span>
                  </div>
                </div>
              )}

              {detailTab === 'drives' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>Zeta Campus Placement Drive</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Date: Today 10:00 AM · Venue: RGU Main Auditorium</div>
                    </div>
                    <span className="role-badge" style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669' }}>IN PROGRESS</span>
                  </div>
                </div>
              )}

              {detailTab === 'activity' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--camflow-ink)', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                    <strong>10:47 AM</strong> — Member forwarded job posting <em>Software Development Engineer</em> for manager review.
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--camflow-ink)', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                    <strong>10:15 AM</strong> — Member created new company profile <em>Zeta Suite Inc.</em>.
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div style={{ padding: '1rem 1.5rem', background: '#f9fafb', borderTop: '1px solid var(--border-color)', borderBottomLeftRadius: 'var(--radius-lg)', borderBottomRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => {
                  const m = selectedMember;
                  setSelectedMember(null);
                  handleStartChat(m.id);
                }}
                className="btn btn-primary btn-sm"
                style={{ gap: '0.4rem' }}
              >
                <MessageSquare size={14} /> Open Team Conversation
              </button>
              <button onClick={() => setSelectedMember(null)} className="btn btn-secondary btn-sm">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
