import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profileApi } from '../services/api';
import { StudentProfile, ProfileCompletionResult } from '../types';
import { ProfileCompletionCard } from '../components/ProfileCompletionCard';
import { User, Mail, Phone, BookOpen, GraduationCap, Award, Globe, Github, Linkedin, FileText, Edit3 } from 'lucide-react';

export const StudentProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [completion, setCompletion] = useState<ProfileCompletionResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    profileApi.getProfile().then((res) => {
      if (res.success && res.data) {
        setProfile(res.data.profile);
        setCompletion(res.data.completion);
      }
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="page-wrapper"><p>Loading profile...</p></div>;

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Student Profile</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Institutional candidate credentials & credentials</p>
        </div>
        <Link to="/student/profile/edit" className="btn btn-primary">
          <Edit3 size={18} />
          Edit Profile
        </Link>
      </div>

      <ProfileCompletionCard editLink="/student/profile/edit" />

      <div className="grid-2">
        {/* Basic & Academic Information */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Required Academic Information</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Roll Number</span>
              <span style={{ fontWeight: 600 }}>{profile?.rollNumber || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Full Name</span>
              <span style={{ fontWeight: 600 }}>{profile?.name || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Department</span>
              <span style={{ fontWeight: 600 }}>{profile?.department || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Graduation Year</span>
              <span style={{ fontWeight: 600 }}>{profile?.graduationYear || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Email</span>
              <span style={{ fontWeight: 600 }}>{profile?.email || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Mobile Number</span>
              <span style={{ fontWeight: 600 }}>{profile?.mobileNumber || <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>UG CGPA</span>
              <span style={{ fontWeight: 600 }}>{profile?.ugCgpa ? `${profile.ugCgpa} / 10.0` : <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>SSLC Percentage</span>
              <span style={{ fontWeight: 600 }}>{profile?.sslcPercentage ? `${profile.sslcPercentage}%` : <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>HSC Percentage</span>
              <span style={{ fontWeight: 600 }}>{profile?.hscPercentage ? `${profile.hscPercentage}%` : <span style={{ color: '#fca5a5' }}>Missing</span>}</span>
            </div>
          </div>
        </div>

        {/* Optional & Professional Information */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Optional Professional Links</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Gender</span>
              <span>{profile?.gender || 'Not specified'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Residency</span>
              <span>{profile?.hostelOrDayScholar || 'Not specified'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>PG CGPA</span>
              <span>{profile?.pgCgpa ? `${profile.pgCgpa} / 10.0` : 'N/A'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>GitHub</span>
              <span>{profile?.github ? <a href={profile.github} target="_blank" rel="noreferrer">{profile.github} ↗</a> : 'Not added'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>LinkedIn</span>
              <span>{profile?.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin} ↗</a> : 'Not added'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Portfolio</span>
              <span>{profile?.portfolio ? <a href={profile.portfolio} target="_blank" rel="noreferrer">{profile.portfolio} ↗</a> : 'Not added'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Resume URL</span>
              <span>{profile?.resumeLink ? <a href={profile.resumeLink} target="_blank" rel="noreferrer">Resume Document ↗</a> : 'Not uploaded'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
