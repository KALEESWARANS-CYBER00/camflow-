import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
 User,
 GraduationCap,
 Building2,
 FileText,
 Briefcase,
 Github,
 Linkedin,
 Globe,
 ExternalLink,
 Award,
 BookOpen,
 CheckCircle2,
 AlertCircle,
 ArrowLeft,
 Download,
 Video,
 Layers,
 Sparkles,
} from 'lucide-react';
import { StudentProfile, ProfileCompletionResult } from '../types';
import { profileApi } from '../services/api';

interface StudentProfileViewProps {
 studentId: string;
 role: 'ORG_ADMIN' | 'ORG_MANAGER';
}

export const StudentProfileView: React.FC<StudentProfileViewProps> = ({ studentId, role }) => {
 const navigate = useNavigate();
 const [profile, setProfile] = useState<StudentProfile | null>(null);
 const [completion, setCompletion] = useState<ProfileCompletionResult | null>(null);
 const [loading, setLoading] = useState<boolean>(true);
 const [error, setError] = useState<string | null>(null);
 const [activeTab, setActiveTab] = useState<'overview' | 'academic' | 'professional' | 'resumes' | 'placement'>('overview');

 useEffect(() => {
 fetchStudentProfile();
 }, [studentId]);

 const fetchStudentProfile = async () => {
 try {
 setLoading(true);
 setError(null);
 const res = await profileApi.getStudentById(studentId);
 if (res.success && res.data) {
 setProfile(res.data);
 } else {

 setError(res.error?.message || 'Failed to load student profile');
 }
 } catch (err: any) {
 console.error('Error fetching student profile:', err);
 setError(err.response?.data?.error?.message || 'Failed to load student profile.');
 } finally {
 setLoading(false);
 }
 };

 const backRoute = role === 'ORG_ADMIN' ? '/org-admin/students' : '/org-manager/members';

 if (loading) {
 return (
 <div className="space-y-4 max-w-6xl mx-auto py-6 px-4">
 <div className="flex items-center space-x-2 text-sm animate-pulse">
 <div className="h-4 w-24 rounded"></div>
 </div>
 <div className="p-6 border dark: rounded-lg animate-pulse space-y-4">
 <div className="h-8 w-64 rounded"></div>
 <div className="h-4 w-96 rounded"></div>
 </div>
 </div>
 );
 }

 if (error || !profile) {
 return (
 <div className="max-w-4xl mx-auto my-8 p-6 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800/40 rounded-lg text-center">
 <AlertCircle size={32} className="mx-auto text-red-500 mb-2" />
 <h3 className="text-base font-medium text-red-900 dark:text-red-300">Unable to load student profile</h3>
 <p className="text-xs text-red-700 dark:text-red-400 mt-1">{error || 'Student record not found.'}</p>
 <button
 onClick={() => navigate(backRoute)}
 className="mt-4 inline-flex items-center space-x-1.5 text-xs font-medium dark: hover:underline"
 >
 <ArrowLeft size={14} />
 <span>Return to student directory</span>
 </button>
 </div>
 );
 }

 const completionPct = completion?.percentage ?? 0;

 return (
 <div className="space-y-6 max-w-7xl mx-auto py-4 px-2">
 {/* Top Breadcrumb & Actions */}
 <div className="flex items-center justify-between">
 <button
 onClick={() => navigate(-1)}
 className="inline-flex items-center space-x-1.5 text-xs font-medium dark: hover: dark:hover: transition-colors"
 >
 <ArrowLeft size={14} />
 <span>Back to Students</span>
 </button>
 <div className="flex items-center space-x-2">
 <span className="text-xs ">Access Scope:</span>
 <span className="px-2 py-0.5 text-[11px] font-mono font-medium rounded dark: border dark:">
 {role === 'ORG_ADMIN' ? 'ORG_ADMIN (FULL ACCESS)' : 'ORG_MANAGER (ASSIGNED SCOPE)'}
 </span>
 </div>
 </div>

 {/* Main Student Banner / Header */}
 <div className=" border dark: rounded-lg p-6 space-y-6">
 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
 <div className="flex items-start space-x-4">
 <div className="w-16 h-16 rounded-full border dark: flex items-center justify-center dark: font-semibold text-xl overflow-hidden shrink-0">
 {profile.photoLink ? (
 <img src={profile.photoLink} alt={profile.name} className="w-full h-full object-cover" />
 ) : (
 profile.name ? profile.name.charAt(0).toUpperCase() : 'S'
 )}
 </div>
 <div className="space-y-1">
 <div className="flex items-center space-x-2">
 <h1 className="text-xl font-bold dark:">{profile.name || 'Student Candidate'}</h1>
 <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
 {profile.placementStatus || 'ELIGIBLE'}
 </span>
 </div>
 <p className="text-xs dark: flex items-center space-x-2">
 <span className="font-mono font-medium dark:">{profile.rollNumber || 'No Roll No'}</span>
 <span>•</span>
 <span>{profile.department || 'Department Not Set'}</span>
 <span>•</span>
 <span>Batch {profile.graduationYear || '2026'}</span>
 </p>
 <p className="text-xs dark:">
 {profile.email} {profile.mobileNumber ? `• ${profile.mobileNumber}` : ''}
 </p>
 </div>
 </div>

 {/* Profile Completion Panel */}
 <div className="w-full md:w-64 p-3 border dark: rounded-md space-y-2">
 <div className="flex items-center justify-between text-xs">
 <span className="font-medium dark:">Profile Completion</span>
 <span className="font-mono font-semibold dark:">{completionPct}%</span>
 </div>
 <div className="w-full h-2 rounded-full overflow-hidden">
 <div
 className={`h-full transition-all duration-300 ${
 completionPct >= 80 ? 'bg-emerald-600' : completionPct >= 50 ? 'bg-amber-500' : ''
 }`}
 style={{ width: `${completionPct}%` }}
 />
 </div>
 {completion?.missingRequiredFields && completion.missingRequiredFields.length > 0 && (
 <p className="text-[10px] text-amber-600 dark:text-amber-400 truncate">
 Missing: {completion.missingRequiredFields.slice(0, 2).join(', ')}
 </p>
 )}
 </div>
 </div>

 {/* Tab Header Navigation */}
 <div className="flex border-b dark: text-xs font-medium space-x-6 overflow-x-auto">
 <button
 onClick={() => setActiveTab('overview')}
 className={`pb-2.5 transition-colors border-b-2 ${
 activeTab === 'overview'
 ? ' dark: dark: font-semibold'
 : 'border-transparent hover: dark:hover:'
 }`}
 >
 Overview & Personal
 </button>
 <button
 onClick={() => setActiveTab('academic')}
 className={`pb-2.5 transition-colors border-b-2 ${
 activeTab === 'academic'
 ? ' dark: dark: font-semibold'
 : 'border-transparent hover: dark:hover:'
 }`}
 >
 Academic Details
 </button>
 <button
 onClick={() => setActiveTab('professional')}
 className={`pb-2.5 transition-colors border-b-2 ${
 activeTab === 'professional'
 ? ' dark: dark: font-semibold'
 : 'border-transparent hover: dark:hover:'
 }`}
 >
 Skills & Portfolio
 </button>
 <button
 onClick={() => setActiveTab('resumes')}
 className={`pb-2.5 transition-colors border-b-2 ${
 activeTab === 'resumes'
 ? ' dark: dark: font-semibold'
 : 'border-transparent hover: dark:hover:'
 }`}
 >
 Resumes & Links
 </button>
 <button
 onClick={() => setActiveTab('placement')}
 className={`pb-2.5 transition-colors border-b-2 ${
 activeTab === 'placement'
 ? ' dark: dark: font-semibold'
 : 'border-transparent hover: dark:hover:'
 }`}
 >
 Applications & History
 </button>
 </div>
 </div>

 {/* Tab Content Panels */}
 {activeTab === 'overview' && (
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 <div className=" border dark: rounded-lg p-5 space-y-4">
 <h3 className="text-sm font-semibold dark: flex items-center space-x-2">
 <User size={16} className="" />
 <span>Personal Information</span>
 </h3>
 <div className="grid grid-cols-2 gap-4 text-xs">
 <div>
 <span className=" block">Full Name</span>
 <span className="font-medium dark:">{profile.name || 'Not provided'}</span>
 </div>
 <div>
 <span className=" block">Roll Number</span>
 <span className="font-mono font-medium dark:">{profile.rollNumber || 'Not provided'}</span>
 </div>
 <div>
 <span className=" block">Gender</span>
 <span className="font-medium dark:">{profile.gender || 'Not provided'}</span>
 </div>
 <div>
 <span className=" block">Hostel / Day Scholar</span>
 <span className="font-medium dark:">{profile.hostelOrDayScholar || 'Not provided'}</span>
 </div>
 <div>
 <span className=" block">Email Address</span>
 <span className="font-medium dark:">{profile.email || 'Not provided'}</span>
 </div>
 <div>
 <span className=" block">Mobile Number</span>
 <span className="font-medium dark:">{profile.mobileNumber || 'Not provided'}</span>
 </div>
 </div>
 </div>

 <div className=" border dark: rounded-lg p-5 space-y-4">
 <h3 className="text-sm font-semibold dark: flex items-center space-x-2">
 <Building2 size={16} className="" />
 <span>Campus & Organization Info</span>
 </h3>
 <div className="grid grid-cols-2 gap-4 text-xs">
 <div>
 <span className=" block">Campus</span>
 <span className="font-medium dark:">{profile.campus || 'Rathinam Tech Zone Campus'}</span>
 </div>
 <div>
 <span className=" block">Department</span>
 <span className="font-medium dark:">{profile.department || 'Not provided'}</span>
 </div>
 <div>
 <span className=" block">Program</span>
 <span className="font-medium dark:">{profile.program || 'B.Tech / B.E.'}</span>
 </div>
 <div>
 <span className=" block">Graduation Year</span>
 <span className="font-mono font-medium dark:">{profile.graduationYear || '2026'}</span>
 </div>
 </div>
 </div>
 </div>
 )}

 {activeTab === 'academic' && (
 <div className=" border dark: rounded-lg p-5 space-y-4">
 <h3 className="text-sm font-semibold dark: flex items-center space-x-2">
 <GraduationCap size={16} className="" />
 <span>Academic Performance Records</span>
 </h3>
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
 <div className="p-3 border dark: rounded-md">
 <span className=" block text-[11px]">UG CGPA</span>
 <span className="font-mono text-base font-bold dark:">
 {profile.ugCgpa !== undefined && profile.ugCgpa !== null ? profile.ugCgpa.toFixed(2) : 'Not provided'}
 </span>
 </div>
 <div className="p-3 border dark: rounded-md">
 <span className=" block text-[11px]">HSC / 12th Percentage</span>
 <span className="font-mono text-base font-bold dark:">
 {profile.hscPercentage !== undefined && profile.hscPercentage !== null ? `${profile.hscPercentage}%` : 'Not provided'}
 </span>
 </div>
 <div className="p-3 border dark: rounded-md">
 <span className=" block text-[11px]">SSLC / 10th Percentage</span>
 <span className="font-mono text-base font-bold dark:">
 {profile.sslcPercentage !== undefined && profile.sslcPercentage !== null ? `${profile.sslcPercentage}%` : 'Not provided'}
 </span>
 </div>
 <div className="p-3 border dark: rounded-md">
 <span className=" block text-[11px]">PG CGPA (Optional)</span>
 <span className="font-mono text-base font-bold dark:">
 {profile.pgCgpa !== undefined && profile.pgCgpa !== null ? profile.pgCgpa.toFixed(2) : 'Not provided'}
 </span>
 </div>
 </div>
 </div>
 )}

 {activeTab === 'professional' && (
 <div className="space-y-6">
 {/* Skills Badges */}
 <div className=" border dark: rounded-lg p-5 space-y-3">
 <h3 className="text-sm font-semibold dark: flex items-center space-x-2">
 <BookOpen size={16} className="" />
 <span>Technical & Professional Skills</span>
 </h3>
 {profile.skills && profile.skills.length > 0 ? (
 <div className="flex flex-wrap gap-2">
 {profile.skills.map((skill, idx) => (
 <span
 key={idx}
 className="px-2.5 py-1 text-xs font-medium rounded-full dark: border dark:"
 >
 {skill}
 </span>
 ))}
 </div>
 ) : (
 <p className="text-xs ">No skills listed.</p>
 )}
 </div>

 {/* Certifications */}
 <div className=" border dark: rounded-lg p-5 space-y-3">
 <h3 className="text-sm font-semibold dark: flex items-center space-x-2">
 <Award size={16} className="" />
 <span>Certifications & Achievements</span>
 </h3>
 {profile.certifications && profile.certifications.length > 0 ? (
 <ul className="space-y-2 text-xs dark:">
 {profile.certifications.map((cert, idx) => (
 <li key={idx} className="flex items-center space-x-2">
 <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
 <span>{cert}</span>
 </li>
 ))}
 </ul>
 ) : (
 <p className="text-xs ">No certifications listed.</p>
 )}
 </div>
 </div>
 )}

 {activeTab === 'resumes' && (
 <div className=" border dark: rounded-lg p-5 space-y-4">
 <h3 className="text-sm font-semibold dark: flex items-center space-x-2">
 <FileText size={16} className="" />
 <span>Professional Documents & External Profiles</span>
 </h3>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
 {profile.resumeLink ? (
 <div className="p-4 border dark: rounded-md space-y-2">
 <div className="flex items-center justify-between">
 <span className="font-semibold dark:">Primary Resume</span>
 <span className="px-2 py-0.5 text-[10px] font-mono bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded">
 DEFAULT
 </span>
 </div>
 <p className=" text-[11px] truncate">{profile.resumeLink}</p>
 <a
 href={profile.resumeLink}
 target="_blank"
 rel="noreferrer"
 className="inline-flex items-center space-x-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline pt-1"
 >
 <Download size={13} />
 <span>View / Download Resume</span>
 </a>
 </div>
 ) : (
 <div className="p-4 border border-dashed dark: rounded-md text-xs">
 No resume uploaded.
 </div>
 )}

 {profile.selfIntroLink && (
 <div className="p-4 border dark: rounded-md space-y-2">
 <div className="flex items-center justify-between">
 <span className="font-semibold dark:">Video Intro</span>
 </div>
 <a
 href={profile.selfIntroLink}
 target="_blank"
 rel="noreferrer"
 className="inline-flex items-center space-x-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline pt-1"
 >
 <Video size={13} />
 <span>Watch Self Introduction</span>
 </a>
 </div>
 )}
 </div>

 <div className="pt-4 border-t dark: grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
 {profile.github && (
 <a
 href={profile.github}
 target="_blank"
 rel="noreferrer"
 className="flex items-center space-x-2 p-2.5 border dark: rounded-md dark: hover: dark:hover: transition-colors"
 >
 <Github size={16} />
 <span className="truncate">GitHub Profile</span>
 <ExternalLink size={12} className="ml-auto " />
 </a>
 )}
 {profile.linkedin && (
 <a
 href={profile.linkedin}
 target="_blank"
 rel="noreferrer"
 className="flex items-center space-x-2 p-2.5 border dark: rounded-md dark: hover: dark:hover: transition-colors"
 >
 <Linkedin size={16} />
 <span className="truncate">LinkedIn Profile</span>
 <ExternalLink size={12} className="ml-auto " />
 </a>
 )}
 {profile.portfolio && (
 <a
 href={profile.portfolio}
 target="_blank"
 rel="noreferrer"
 className="flex items-center space-x-2 p-2.5 border dark: rounded-md dark: hover: dark:hover: transition-colors"
 >
 <Globe size={16} />
 <span className="truncate">Portfolio Website</span>
 <ExternalLink size={12} className="ml-auto " />
 </a>
 )}
 </div>
 </div>
 )}

 {activeTab === 'placement' && (
 <div className=" border dark: rounded-lg p-5 space-y-4">
 <h3 className="text-sm font-semibold dark: flex items-center space-x-2">
 <Briefcase size={16} className="" />
 <span>Applications & Placement Activity</span>
 </h3>
 <div className="text-center py-8 text-xs border border-dashed dark: rounded-md">
 No active placement applications recorded for this student candidate.
 </div>
 </div>
 )}
 </div>
 );
};
