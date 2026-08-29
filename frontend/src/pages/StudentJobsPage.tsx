import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi, profileApi } from '../services/api';
import { Job, StudentProfile, JobApplication, EligibilityResult } from '../types';
import {
  Briefcase,
  Search,
  Building,
  MapPin,
  Bookmark,
  BookmarkCheck,
  CheckCircle,
  XCircle,
  Clock,
  Send,
  AlertTriangle,
  FileText,
  ChevronRight
} from 'lucide-react';

export const StudentJobsPage: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [myApplications, setMyApplications] = useState<JobApplication[]>([]);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');

  // Modal states
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [eligibility, setEligibility] = useState<EligibilityResult | null>(null);
  const [checkingElig, setCheckingElig] = useState<boolean>(false);
  const [applying, setApplying] = useState<boolean>(false);
  const [selectedResumeUrl, setSelectedResumeUrl] = useState<string>('');
  const [applyMessage, setApplyMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [jobsRes, appsRes, profRes] = await Promise.all([
        studentApi.getJobs(),
        studentApi.getMyApplications(),
        profileApi.getProfile(),
      ]);

      if (jobsRes.success && jobsRes.data) setJobs(jobsRes.data);
      if (appsRes.success && appsRes.data) setMyApplications(appsRes.data);
      if (profRes.success && profRes.data) {
        const p = profRes.data.profile as StudentProfile;
        setProfile(p);
        if (p.resumeLink) setSelectedResumeUrl(p.resumeLink);
      }
    } catch (err) {
      console.error('Error loading jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const hasApplied = (jobId: string): boolean => {
    return myApplications.some((a) => a.jobId === jobId && a.stage !== 'WITHDRAWN');
  };

  const isJobSaved = (jobId: string): boolean => {
    return !!(profile?.savedJobIds && profile.savedJobIds.includes(jobId));
  };

  const handleToggleSave = async (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      if (isJobSaved(jobId)) {
        const res = await studentApi.unsaveJob(jobId);
        if (res.success && res.data) setProfile(res.data);
      } else {
        const res = await studentApi.saveJob(jobId);
        if (res.success && res.data) setProfile(res.data);
      }
    } catch (err) {
      console.error('Error saving job:', err);
    }
  };

  const handleOpenJobModal = async (job: Job) => {
    setSelectedJob(job);
    setApplyMessage(null);
    setCheckingElig(true);
    try {
      const elRes = await studentApi.checkEligibility(job.id);
      if (elRes.success && elRes.data) {
        setEligibility(elRes.data);
      }
    } catch (err) {
      console.error('Error checking eligibility:', err);
    } finally {
      setCheckingElig(false);
    }
  };

  const handleApply = async () => {
    if (!selectedJob) return;
    setApplying(true);
    setApplyMessage(null);
    try {
      const res = await studentApi.applyForJob(selectedJob.id, {
        resumeLink: selectedResumeUrl || profile?.resumeLink,
      });
      if (res.success) {
        setApplyMessage({ type: 'success', text: 'Application submitted successfully!' });
        await loadData();
        setTimeout(() => setSelectedJob(null), 1500);
      } else {
        setApplyMessage({ type: 'error', text: res.error?.message || 'Failed to submit application.' });
      }
    } catch (err: any) {
      setApplyMessage({
        type: 'error',
        text: err.response?.data?.error?.message || 'Application denied by server.',
      });
    } finally {
      setApplying(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.jobTitle.toLowerCase().includes(search.toLowerCase()) ||
      job.companyName.toLowerCase().includes(search.toLowerCase()) ||
      (job.location && job.location.toLowerCase().includes(search.toLowerCase()));

    const matchesDept =
      selectedDept === 'ALL' ||
      !job.eligibleDepartments ||
      job.eligibleDepartments.length === 0 ||
      job.eligibleDepartments.includes('ALL') ||
      job.eligibleDepartments.includes(selectedDept);

    return matchesSearch && matchesDept;
  });

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <div className="spinner" style={{ margin: '0 auto 1rem auto' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading eligible campus job opportunities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Campus Opportunities
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Verified job openings matching your academic branch and CGPA credentials.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => navigate('/student/recommended-jobs')} className="btn btn-secondary btn-sm">
            Recommended Jobs
          </button>
          <button onClick={() => navigate('/student/saved-jobs')} className="btn btn-secondary btn-sm">
            <Bookmark size={14} /> Saved Jobs ({profile?.savedJobIds?.length || 0})
          </button>
        </div>
      </div>

      {/* Filter & Search Controls */}
      <div className="card" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.4rem' }}
              placeholder="Search by job title, company, or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div style={{ width: '220px' }}>
            <select
              className="form-select"
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
            >
              <option value="ALL">All Departments</option>
              <option value="Department of Computer Science & Engineering">CSE</option>
              <option value="Department of Information Technology">IT</option>

              <option value="Department of Electronics & Communication Engineering">ECE</option>
              <option value="Department of Mechanical Engineering">MECH</option>
              <option value="Department of Civil Engineering">CIVIL</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job Cards */}
      {filteredJobs.length > 0 ? (
        <div className="grid-2">
          {filteredJobs.map((job) => {
            const applied = hasApplied(job.id);
            const saved = isJobSaved(job.id);

            return (
              <div
                key={job.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'transform 0.15s ease',
                  borderTop: applied ? '3px solid #16a34a' : '3px solid var(--camflow-ochre)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0, color: 'var(--camflow-ink)' }}>
                        {job.jobTitle}
                      </h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--camflow-ochre)', fontWeight: 600, margin: '0.2rem 0' }}>
                        <Building size={14} style={{ display: 'inline', marginRight: '4px' }} />
                        {job.companyName}
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleToggleSave(job.id, e)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                      title={saved ? 'Unsave Job' : 'Save Job'}
                    >
                      {saved ? <BookmarkCheck size={20} color="var(--camflow-ochre)" /> : <Bookmark size={20} color="var(--text-muted)" />}
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem', fontSize: '0.8rem' }}>
                    <span className="badge badge-info" style={{ background: 'rgba(220, 47, 2, 0.1)', color: 'var(--camflow-ochre)' }}>
                      {job.ctcLpa ? `${job.ctcLpa} LPA` : 'Best in Industry'}
                    </span>
                    <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={12} /> {job.location || 'Pan India'}
                    </span>
                    {job.minCgpa && (
                      <span style={{ color: 'var(--text-muted)' }}>Min CGPA: {job.minCgpa}</span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {job.jobDescription || 'No description provided.'}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                  <div>
                    {applied ? (
                      <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle size={12} /> APPLIED
                      </span>
                    ) : (
                      <span className="badge badge-info">OPEN FOR APPLICATION</span>
                    )}
                  </div>
                  <button onClick={() => handleOpenJobModal(job)} className="btn btn-primary btn-sm">
                    {applied ? 'View Application' : 'View & Apply'} <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <Briefcase size={32} color="var(--text-muted)" style={{ margin: '0 auto 1rem auto' }} />
          <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>No jobs found matching your criteria</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Try adjusting your search terms or department filters.
          </p>
        </div>
      )}

      {/* View & Apply Modal */}
      {selectedJob && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(3, 7, 30, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
          }}
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="card"
            style={{ width: '100%', maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>{selectedJob.jobTitle}</h2>
                <p style={{ color: 'var(--camflow-ochre)', fontWeight: 600, fontSize: '0.95rem' }}>{selectedJob.companyName}</p>
              </div>
              <button onClick={() => setSelectedJob(null)} className="btn btn-secondary btn-sm">
                ✕
              </button>
            </div>

            {applyMessage && (
              <div className={`alert ${applyMessage.type === 'success' ? 'alert-success' : 'alert-error'}`} style={{ marginBottom: '1rem' }}>
                {applyMessage.text}
              </div>
            )}

            {/* Eligibility Check Banner */}
            <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: checkingElig ? 'var(--bg-app)' : eligibility?.eligible ? 'rgba(22, 163, 74, 0.1)' : 'rgba(208, 0, 0, 0.1)', marginBottom: '1rem', border: eligibility?.eligible ? '1px solid #16a34a' : '1px solid var(--camflow-brick)' }}>
              {checkingElig ? (
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Evaluating eligibility requirements...</span>
              ) : eligibility?.eligible ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#16a34a' }}>
                  <CheckCircle size={18} />
                  <strong style={{ fontSize: '0.9rem' }}>You are Eligible to apply for this role.</strong>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--camflow-brick)', marginBottom: '0.3rem' }}>
                    <XCircle size={18} />
                    <strong style={{ fontSize: '0.9rem' }}>Ineligible for this job posting:</strong>
                  </div>
                  <ul style={{ paddingLeft: '1.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {eligibility?.reasons.map((r, i) => <li key={i}>{r}</li>)}
                  </ul>
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Location:</span>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedJob.location || 'Pan India'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>CTC Package:</span>
                <strong style={{ display: 'block', color: 'var(--camflow-ochre)' }}>{selectedJob.ctcLpa ? `${selectedJob.ctcLpa} LPA` : 'Best in Industry'}</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Eligible Departments:</span>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>
                  {selectedJob.eligibleDepartments?.join(', ') || 'All Departments'}
                </strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Min Academic CGPA:</span>
                <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{selectedJob.minCgpa || 'No Min Cutoff'}</strong>
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.4rem' }}>Job Description</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', background: 'var(--bg-app)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
                {selectedJob.jobDescription}
              </p>
            </div>

            {/* Resume Selection */}
            {!hasApplied(selectedJob.id) && eligibility?.eligible && (
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">Select Placement Resume</label>
                {profile?.resumes && profile.resumes.length > 0 ? (
                  <select
                    className="form-select"
                    value={selectedResumeUrl}
                    onChange={(e) => setSelectedResumeUrl(e.target.value)}
                  >
                    {profile.resumes.map((resItem) => (
                      <option key={resItem.id} value={resItem.url}>
                        {resItem.title} {resItem.isDefault ? '(Default)' : ''}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Using profile resume: <strong>{profile?.resumeLink || 'None link added'}</strong>. You can update resumes under Profile.
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button onClick={() => setSelectedJob(null)} className="btn btn-secondary">
                Close
              </button>
              {hasApplied(selectedJob.id) ? (
                <button disabled className="btn btn-secondary">
                  Already Applied
                </button>
              ) : (
                <button
                  onClick={handleApply}
                  className="btn btn-primary"
                  disabled={!eligibility?.eligible || applying}
                >
                  <Send size={16} /> {applying ? 'Submitting Application...' : 'Confirm & Submit Application'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};