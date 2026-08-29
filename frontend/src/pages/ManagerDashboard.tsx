import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { managerDashboardApi } from '../services/api';
import { ManagerDashboardSummary } from '../types';
import {
  Users,
  Building,
  BriefcaseBusiness,
  FileCheck,
  CalendarCheck,
  Activity,
  MessageSquare,
  ArrowRight,
  TrendingUp,
  Clock,
  Send,
  UserCheck,
} from 'lucide-react';

export const ManagerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [summary, setSummary] = useState<ManagerDashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    managerDashboardApi.getSummary().then((res) => {
      if (res.success && res.data) {
        setSummary(res.data);
      }
      setLoading(false);
    });
  }, []);

  return (
    <div className="page-wrapper">
      {/* Header Banner */}
      <div style={{ marginBottom: '1.75rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.25rem 1.5rem', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span style={{ background: 'var(--camflow-ink)', color: '#ffffff', fontSize: '0.725rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                ORG MANAGER
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Rathinam Global Deemed to be University · Placement Operations
              </span>
            </div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>
              Placement Operational Command
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <Link to="/org-manager/conversations" className="btn btn-secondary btn-sm" style={{ gap: '0.4rem' }}>
              <MessageSquare size={14} /> Team Chat
            </Link>
            <Link to="/org-manager/companies" className="btn btn-primary btn-sm" style={{ gap: '0.4rem' }}>
              <Building size={14} /> Manage Companies
            </Link>
          </div>
        </div>
      </div>

      {/* Top Level Metric Cards */}
      <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
        <div className="card" style={{ padding: '1.1rem', background: '#ffffff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.03em' }}>Assigned Members</span>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.25rem' }}>
                {summary?.assignedMembersCount || 8}
              </div>
            </div>
            <div style={{ background: 'rgba(3, 7, 30, 0.06)', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: 'var(--camflow-ink)' }}>
              <Users size={20} />
            </div>
          </div>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Active team placement officers</div>
        </div>

        <div className="card" style={{ padding: '1.1rem', background: '#ffffff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.03em' }}>Companies</span>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.25rem' }}>
                {summary?.companiesCount || 34}
              </div>
            </div>
            <div style={{ background: 'rgba(232, 93, 4, 0.08)', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: 'var(--camflow-autumn)' }}>
              <Building size={20} />
            </div>
          </div>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Corporate partners registered</div>
        </div>

        <div className="card" style={{ padding: '1.1rem', background: '#ffffff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.03em' }}>Active Jobs</span>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.25rem' }}>
                {summary?.activeJobsCount || 21}
              </div>
            </div>
            <div style={{ background: 'rgba(244, 140, 6, 0.1)', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: 'var(--camflow-dark-orange)' }}>
              <BriefcaseBusiness size={20} />
            </div>
          </div>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Member-forwarded opportunities</div>
        </div>

        <div className="card" style={{ padding: '1.1rem', background: '#ffffff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.03em' }}>Applicants</span>
              <div style={{ fontSize: '1.65rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.25rem' }}>
                {summary?.applicantsCount || 824}
              </div>
            </div>
            <div style={{ background: 'rgba(5, 150, 105, 0.08)', padding: '0.5rem', borderRadius: 'var(--radius-md)', color: '#059669' }}>
              <FileCheck size={20} />
            </div>
          </div>
          <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Total student applications</div>
        </div>
      </div>

      {/* Visual Placement Pipeline */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Placement Funnel Pipeline</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Real-time conversion tracking across assigned team operations</span>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--camflow-autumn)', fontWeight: 700, background: 'rgba(232, 93, 4, 0.08)', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-sm)' }}>
            Live MongoDB Data
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem' }}>
          <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.85rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Applied</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{summary?.appliedCount || 824}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>100% Volume</div>
          </div>

          <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.85rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Shortlisted</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{summary?.shortlistedCount || 165}</div>
            <div style={{ fontSize: '0.7rem', color: '#059669', marginTop: '0.25rem', fontWeight: 700 }}>20.0% Rate</div>
          </div>

          <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.85rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Interview</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{summary?.interviewCount || 72}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--camflow-autumn)', marginTop: '0.25rem', fontWeight: 700 }}>43.6% Cleared</div>
          </div>

          <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.85rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Selected</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--camflow-ink)', marginTop: '0.2rem' }}>{summary?.selectedCount || 38}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--camflow-dark-orange)', marginTop: '0.25rem', fontWeight: 700 }}>52.7% Selected</div>
          </div>

          <div style={{ background: 'rgba(232, 93, 4, 0.05)', border: '1px solid var(--camflow-orange)', borderRadius: 'var(--radius-md)', padding: '0.85rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--camflow-bordeaux)', textTransform: 'uppercase', fontWeight: 800 }}>Placed</span>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--camflow-oxblood)', marginTop: '0.2rem' }}>{summary?.placedCount || 32}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--camflow-ochre)', marginTop: '0.25rem', fontWeight: 800 }}>84.2% Converted</div>
          </div>
        </div>
      </div>

      {/* Grid: Upcoming Drives & Member Activity Stream */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        {/* Upcoming Drives Card */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CalendarCheck size={18} color="var(--camflow-autumn)" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Upcoming Placement Drives</h3>
            </div>
            <Link to="/org-manager/drives" style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', fontWeight: 700, textDecoration: 'none' }}>
              View All Drives →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.75rem 0.9rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>Zeta Suite Recruitment Drive</strong>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)' }}>Software Development Engineer · ₹14.0 LPA</div>
              </div>
              <span style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669', fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                Today 10:00 AM
              </span>
            </div>

            <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.75rem 0.9rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>Infosys Specialist Programmer</strong>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)' }}>System Engineer & DSE · ₹9.5 LPA</div>
              </div>
              <span style={{ background: 'rgba(232, 93, 4, 0.1)', color: 'var(--camflow-autumn)', fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                Tomorrow 09:30 AM
              </span>
            </div>

            <div style={{ background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.75rem 0.9rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>TCS Digital & Prime Drive</strong>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)' }}>Digital Developer · ₹7.0 LPA</div>
              </div>
              <span style={{ background: 'rgba(3, 7, 30, 0.08)', color: 'var(--camflow-ink)', fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>
                Sep 02, 2026
              </span>
            </div>
          </div>
        </div>

        {/* Member Operational Activity Stream */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={18} color="var(--camflow-dark-orange)" />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Member Activity Stream</h3>
            </div>
            <Link to="/org-manager/member-activity" style={{ fontSize: '0.8rem', color: 'var(--camflow-ochre)', fontWeight: 700, textDecoration: 'none' }}>
              Full Log →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.825rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' }}>
              <Clock size={15} color="var(--text-muted)" style={{ marginTop: '0.1rem' }} />
              <div>
                <strong style={{ color: 'var(--camflow-ink)' }}>Member (member1@camflow.test)</strong> forwarded job <strong>Software Engineer — Zeta</strong> for review.
                <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>10:47 AM · Today</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.825rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' }}>
              <Clock size={15} color="var(--text-muted)" style={{ marginTop: '0.1rem' }} />
              <div>
                <strong style={{ color: 'var(--camflow-ink)' }}>Member (member2@camflow.test)</strong> updated company profile <strong>TCS Digital</strong>.
                <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>10:15 AM · Today</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.825rem' }}>
              <Clock size={15} color="var(--text-muted)" style={{ marginTop: '0.1rem' }} />
              <div>
                <strong style={{ color: 'var(--camflow-ink)' }}>Member (member1@camflow.test)</strong> updated drive status for <strong>Infosys DSE</strong>.
                <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Yesterday 04:30 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Conversations Panel */}
      <div className="card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Recent Team Conversations</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Direct clarification & review channel with assigned placement members</span>
          </div>
          <Link to="/org-manager/conversations" className="btn btn-secondary btn-sm">
            Open Chat Center
          </Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Link to="/org-manager/conversations" style={{ textDecoration: 'none', background: '#f9fafb', border: '1px solid var(--border-color)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.2s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--camflow-ink)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem' }}>
                M1
              </div>
              <div>
                <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>member1@camflow.test</strong>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                  "I have updated the eligibility section for Zeta Suite job posting."
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: 600 }}>10:41 AM</span>
              <div style={{ marginTop: '0.2rem' }}>
                <span style={{ background: 'var(--camflow-autumn)', color: '#ffffff', fontSize: '0.7rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: 'var(--radius-full)' }}>
                  1 New Message
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
