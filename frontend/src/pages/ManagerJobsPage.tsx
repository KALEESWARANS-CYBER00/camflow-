import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { chatApi } from '../services/api';
import {
  BriefcaseBusiness,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Search,
  Filter,
  Building,
  DollarSign,
  MapPin,
  Clock,
} from 'lucide-react';

interface ManagerJob {
  id: string;
  jobTitle: string;
  companyName: string;
  ctc: string;
  location: string;
  createdByEmail: string;
  status: 'FORWARDED_TO_MANAGER' | 'APPROVED_BY_MANAGER' | 'REJECTED_BY_MANAGER' | 'NEEDS_CLARIFICATION';
  createdAt: string;
  description: string;
}

export const ManagerJobsPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<ManagerJob[]>([
    {
      id: 'job-101',
      jobTitle: 'Software Development Engineer',
      companyName: 'Zeta Suite Inc.',
      ctc: '₹14.0 LPA',
      location: 'Bengaluru',
      createdByEmail: 'member1@camflow.test',
      status: 'FORWARDED_TO_MANAGER',
      createdAt: '2026-08-29T10:45:00Z',
      description: 'Looking for full-stack software development engineers proficient in Java Spring Boot and React/TypeScript.',
    },
    {
      id: 'job-102',
      jobTitle: 'System Engineer & DSE',
      companyName: 'Infosys Limited',
      ctc: '₹9.5 LPA',
      location: 'Chennai / Pan India',
      createdByEmail: 'member2@camflow.test',
      status: 'APPROVED_BY_MANAGER',
      createdAt: '2026-08-28T14:30:00Z',
      description: 'Specialist Programmer role for B.Tech CS/IT 2026 batch candidates with 70%+ CGPA.',
    },
    {
      id: 'job-103',
      jobTitle: 'Digital Developer',
      companyName: 'TCS Digital',
      ctc: '₹7.0 LPA',
      location: 'Coimbatore',
      createdByEmail: 'member1@camflow.test',
      status: 'NEEDS_CLARIFICATION',
      createdAt: '2026-08-27T09:15:00Z',
      description: 'Digital role for full-stack developers. Requires clarification on minimum CGPA cutoff.',
    },
  ]);

  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const handleApprove = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: 'APPROVED_BY_MANAGER' } : j))
    );
  };

  const handleReject = (jobId: string) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: 'REJECTED_BY_MANAGER' } : j))
    );
  };

  const handleRequestClarification = async (job: ManagerJob) => {
    try {
      // Start team conversation with job entity reference
      const convRes = await chatApi.getTeamConversations();
      if (convRes.success && convRes.data) {
        const conv = convRes.data[0];
        if (conv) {
          await chatApi.sendMessage({
            conversationId: conv.id,
            content: `Clarification Request for Job '${job.jobTitle}' (${job.companyName}): Please review eligibility requirements.`,
            entityType: 'JOB',
            entityId: job.id,
            entityTitle: job.jobTitle,
            entitySubtext: job.companyName,
          });
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setJobs((prev) =>
        prev.map((j) => (j.id === job.id ? { ...j, status: 'NEEDS_CLARIFICATION' } : j))
      );
      navigate('/org-manager/conversations');
    }
  };

  const filteredJobs = jobs.filter((j) =>
    statusFilter === 'ALL' ? true : j.status === statusFilter
  );

  return (
    <div className="page-wrapper">
      {/* Top Banner */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <BriefcaseBusiness size={20} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>
              Job Approval & Forwarding Pipeline
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            Review, approve, or request clarification on jobs forwarded by assigned team members
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="card" style={{ marginBottom: '1.25rem', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
        {['ALL', 'FORWARDED_TO_MANAGER', 'APPROVED_BY_MANAGER', 'NEEDS_CLARIFICATION', 'REJECTED_BY_MANAGER'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`btn btn-sm ${statusFilter === st ? 'btn-primary' : 'btn-secondary'}`}
            style={{ fontSize: '0.775rem' }}
          >
            {st.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredJobs.map((j) => (
          <div key={j.id} className="card" style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>{j.jobTitle}</h3>
                <span className={`role-badge ${j.status.toLowerCase()}`}>
                  {j.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>
                  <Building size={14} color="var(--camflow-autumn)" /> {j.companyName}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700, color: '#059669' }}>
                  <DollarSign size={14} /> {j.ctc}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <MapPin size={14} /> {j.location}
                </span>
              </div>

              <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Forwarded by <strong>{j.createdByEmail}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {j.status === 'FORWARDED_TO_MANAGER' && (
                <>
                  <button onClick={() => handleApprove(j.id)} className="btn btn-primary btn-sm" style={{ gap: '0.3rem', background: '#059669', borderColor: '#059669' }}>
                    <CheckCircle2 size={14} /> Approve
                  </button>
                  <button onClick={() => handleRequestClarification(j)} className="btn btn-secondary btn-sm" style={{ gap: '0.3rem' }}>
                    <MessageSquare size={14} /> Clarification Chat
                  </button>
                  <button onClick={() => handleReject(j.id)} className="btn btn-secondary btn-sm" style={{ gap: '0.3rem', color: '#dc2626' }}>
                    <XCircle size={14} /> Reject
                  </button>
                </>
              )}

              {j.status === 'APPROVED_BY_MANAGER' && (
                <span style={{ color: '#059669', fontSize: '0.85rem', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <CheckCircle2 size={16} /> Approved & Published
                </span>
              )}

              {j.status === 'NEEDS_CLARIFICATION' && (
                <button onClick={() => handleRequestClarification(j)} className="btn btn-secondary btn-sm" style={{ gap: '0.3rem' }}>
                  <MessageSquare size={14} /> Open Thread
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
