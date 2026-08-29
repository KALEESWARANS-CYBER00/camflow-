import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
 FileCheck,
 Search,
 Filter,
 CheckCircle2,
 XCircle,
 Building,
 BriefcaseBusiness,
 GraduationCap,
 Sparkles,
 Eye,
 X,
 ExternalLink,
 Download,
 Phone,
 Mail,
 User,
 Award,
 BookOpen,
} from 'lucide-react';
import { jobApplicationApi, profileApi } from '../services/api';
import { StudentProfile } from '../types';

interface CandidateApplication {
 id: string;
 studentId?: string;
 userId?: string;
 studentName?: string;
 rollNumber?: string;
 department?: string;
 cgpa?: number;
 email?: string;
 mobileNumber?: string;
 jobTitle?: string;
 companyName?: string;
 atsScore?: number;
 stage?: string;
 appliedAt?: string;
 resumeLink?: string;
}


export const ManagerApplicationsPage: React.FC = () => {
 const navigate = useNavigate();
 const [applications, setApplications] = useState<CandidateApplication[]>([]);
 const [loading, setLoading] = useState<boolean>(true);
 const [stageFilter, setStageFilter] = useState<string>('ALL');
 const [searchTerm, setSearchTerm] = useState<string>('');

 // Drawer / Detail View Modal State
 const [selectedApp, setSelectedApp] = useState<CandidateApplication | null>(null);
 const [studentDetails, setStudentDetails] = useState<StudentProfile | null>(null);
 const [loadingStudent, setLoadingStudent] = useState<boolean>(false);

 useEffect(() => {
 fetchApplications();
 }, []);

 const fetchApplications = async () => {
 try {
 setLoading(true);
 const res = await jobApplicationApi.getApplications();
 if (res.success && res.data) {
 setApplications(res.data);
 }
 } catch (err) {
 console.error('Failed to load applications:', err);
 } finally {
 setLoading(false);
 }
 };

 const handleOpenDetails = async (app: CandidateApplication) => {
 setSelectedApp(app);
 setStudentDetails(null);

 const sId = app.studentId || app.userId;
 if (sId) {
 try {
 setLoadingStudent(true);
 const res = await profileApi.getStudentById(sId);
 if (res.success && res.data) {
 setStudentDetails(res.data);
 }

 } catch (err) {
 console.error('Error fetching student profile details:', err);
 } finally {
 setLoadingStudent(false);
 }
 }
 };

 const handleUpdateStage = async (appId: string, newStage: any) => {
 try {
 const res = await jobApplicationApi.updateStage(appId, newStage);
 if (res.success) {
 setApplications((prev) =>
 prev.map((a) => (a.id === appId ? { ...a, stage: newStage } : a))
 );
 if (selectedApp && selectedApp.id === appId) {
 setSelectedApp((prev) => (prev ? { ...prev, stage: newStage } : null));
 }
 }
 } catch (err) {
 console.error('Failed to update application stage:', err);
 }
 };

 const filteredApps = applications.filter((a) => {
 const matchesStage = stageFilter === 'ALL' || a.stage === stageFilter;
 const matchesSearch =
 (a.studentName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
 (a.rollNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
 (a.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
 (a.jobTitle || '').toLowerCase().includes(searchTerm.toLowerCase());
 return matchesStage && matchesSearch;
 });

 return (
 <div className="space-y-6 ">
 {/* Top Banner */}
 <div className="flex flex-col sm:flex-row sm:items-center justify-between ga border-b dark: pb-4">
 <div>
 <h1 className="text-xl font-bold dark: flex items-center space-x-2">
 <FileCheck className=" dark:" size={22} />
 <span>Candidate Placement Applications Pipeline</span>
 </h1>
 <p className="text-xs dark: mt-1">
 Real-time candidate submissions, ATS matching scores, stage tracking, and candidate details
 </p>
 </div>
 <div className="flex items-center space-x-2 text-xs">
 <span className=".5 rounded dark: border dark: font-mono font-medium">
 Total Submissions: {applications.length}
 </span>
 </div>
 </div>

 {/* Search & Stage Filters */}
 <div className="flex flex-col sm:flex-row items-center justify-between ga">
 <div className="relative w-full sm:w-80">
 <Search size={15} className="absolute left-3 to/2 -translate-y-1/2 " />
 <input
 type="text"
 placeholder="Search student, roll no, company, job..."
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 className="w-full pl-9 pr-3 .5 text-xs border dark: rounded-md focus:outline-none focus:ring-1 focus:ring-slate-400 dark:"
 />
 </div>

 <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto text-xs pb-1 sm:pb-0">
 {['ALL', 'APPLIED', 'SHORTLISTED', 'INTERVIEW_SCHEDULED', 'SELECTED', 'OFFER_ISSUED', 'REJECTED'].map((st) => (
 <button
 key={st}
 onClick={() => setStageFilter(st)}
 className={`.5 text-[11px] font-semibold rounded transition-colors ${
 stageFilter === st
 ? ' text-white dark:'
 : ' dark: hover: dark:hover:'
 }`}
 >
 {st.replace(/_/g, ' ')}
 </button>
 ))}
 </div>
 </div>

 {/* Applications Data Table */}
 <div className=" border dark: rounded-lg overflow-hidden">
 {loading ? (
 <div className=" text-center text-xs ">Loading candidate applications...</div>
 ) : filteredApps.length === 0 ? (
 <div className=" text-center text-xs ">No student applications matching filter criteria.</div>
 ) : (
 <div className="overflow-x-auto">
 <table className="w-full text-left text-xs border-collapse">
 <thead>
 <tr className=" border-b dark: dark: font-semibold uppercase tracking-wider text-[11px]">
 <th className="">Candidate</th>
 <th className="">Department & CGPA</th>
 <th className="">Job & Company</th>
 <th className="">ATS Match</th>
 <th className="">Current Stage</th>
 <th className=" text-right">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
 {filteredApps.map((a) => (
 <tr key={a.id} className="hover:/80 dark:hover:/40 transition-colors">
 <td className="">
 <div className="flex items-center space-x-2">
 <div className="w-7 h-7 rounded-full border dark: flex items-center justify-center font-bold dark: text-xs">
 {a.studentName ? a.studentName.charAt(0).toUpperCase() : 'S'}
 </div>
 <div>
 <p className="font-semibold dark:">{a.studentName}</p>
 <p className="text-[11px] font-mono ">{a.rollNumber}</p>
 </div>
 </div>
 </td>
 <td className="">
 <p className=" dark:">{a.department}</p>
 <p className="text-[11px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">{a.cgpa} CGPA</p>
 </td>
 <td className="">
 <p className="font-semibold dark:">{a.jobTitle}</p>
 <p className="text-[11px] ">{a.companyName}</p>
 </td>
 <td className="">
 <span className="inline-flex items-center space-x-1 .5 text-[11px] font-mono font-semibold rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
 <Sparkles size={11} />
 <span>{a.atsScore}% ATS</span>
 </span>
 </td>
 <td className="">
 <span className=" .5 text-[10px] font-mono font-semibold rounded dark: border dark:">
 {(a.stage || 'APPLIED').replace(/_/g, ' ')}
 </span>
 </td>
 <td className=" text-right space-x-2">
 <button
 onClick={() => handleOpenDetails(a)}
 className="inline-flex items-center space-x-1 .5 text-[11px] font-medium rounded border dark: dark: hover: dark:hover: transition-colors"
 >
 <Eye size={12} />
 <span>View Full Details</span>
 </button>
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 )}
 </div>

 {/* Candidate Application Full Detail Modal Drawer */}
 {selectedApp && (
 <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
 <div className="w-full max-w-2xl h-full overflow-y-auto border-l dark: space-y-6 shadow-2xl animate-in slide-in-from-right duration-200">
 {/* Modal Header */}
 <div className="flex items-center justify-between border-b dark: pb-4">
 <div>
 <span className="text-[10px] font-mono font-bold uppercase tracking-wider ">
 Candidate Application Profile
 </span>
 <h2 className="text-lg font-bold dark:">{selectedApp.studentName}</h2>
 <p className="text-xs font-mono">Roll: {selectedApp.rollNumber} • {selectedApp.department}</p>
 </div>
 <button
 onClick={() => setSelectedApp(null)}
 className=" rounded-md hover: dark:hover: hover: dark:hover:"
 >
 <X size={18} />
 </button>
 </div>

 {/* Quick Actions & Stage Pipeline Controls */}
 <div className=" border dark: rounded-lg space-y-3">
 <div className="flex items-center justify-between text-xs">
 <span className="font-semibold dark:">Pipeline Stage Transition</span>
 <span className=" .5 text-[10px] font-mono font-bold rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
 {(selectedApp.stage || 'APPLIED').replace(/_/g, ' ')}
 </span>
 </div>
 <div className="flex flex-wrap ga text-xs">
 <button
 onClick={() => handleUpdateStage(selectedApp.id, 'SHORTLISTED')}
 className={` .5 rounded font-medium border text-xs transition-colors ${
 selectedApp.stage === 'SHORTLISTED'
 ? 'bg-emerald-600 text-white border-emerald-600'
 : ' dark: dark: hover:'
 }`}
 >
 Shortlist
 </button>
 <button
 onClick={() => handleUpdateStage(selectedApp.id, 'INTERVIEW_SCHEDULED')}
 className={` .5 rounded font-medium border text-xs transition-colors ${
 selectedApp.stage === 'INTERVIEW_SCHEDULED'
 ? 'bg-blue-600 text-white border-blue-600'
 : ' dark: dark: hover:'
 }`}
 >
 Schedule Interview
 </button>
 <button
 onClick={() => handleUpdateStage(selectedApp.id, 'SELECTED')}
 className={` .5 rounded font-medium border text-xs transition-colors ${
 selectedApp.stage === 'SELECTED'
 ? 'bg-emerald-600 text-white border-emerald-600'
 : ' dark: dark: hover:'
 }`}
 >
 Select Candidate
 </button>
 <button
 onClick={() => handleUpdateStage(selectedApp.id, 'OFFER_ISSUED')}
 className={` .5 rounded font-medium border text-xs transition-colors ${
 selectedApp.stage === 'OFFER_ISSUED'
 ? 'bg-purple-600 text-white border-purple-600'
 : ' dark: dark: hover:'
 }`}
 >
 Issue Offer
 </button>
 <button
 onClick={() => handleUpdateStage(selectedApp.id, 'REJECTED')}
 className={` .5 rounded font-medium border text-xs transition-colors ${
 selectedApp.stage === 'REJECTED'
 ? 'bg-red-600 text-white border-red-600'
 : ' dark: dark: hover:'
 }`}
 >
 Reject
 </button>
 </div>
 </div>

 {/* Application Overview Grid */}
 <div className="grid grid-cols-2 ga text-xs">
 <div className=" border dark: rounded-md">
 <span className=" block text-[11px]">Job Title</span>
 <span className="font-semibold dark:">{selectedApp.jobTitle}</span>
 </div>
 <div className=" border dark: rounded-md">
 <span className=" block text-[11px]">Target Company</span>
 <span className="font-semibold dark:">{selectedApp.companyName}</span>
 </div>
 <div className=" border dark: rounded-md">
 <span className=" block text-[11px]">Academic CGPA</span>
 <span className="font-mono font-bold dark:">{selectedApp.cgpa} CGPA</span>
 </div>
 <div className=" border dark: rounded-md">
 <span className=" block text-[11px]">ATS Resume Score</span>
 <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{selectedApp.atsScore}% Match</span>
 </div>
 </div>

 {/* Complete Student Profile Info */}
 <div className="space-y-4 pt-2">
 <h3 className="text-xs font-semibold dark: uppercase tracking-wider border-b dark: pb-2">
 Complete Student Dossier & Documents
 </h3>

 {loadingStudent ? (
 <div className=" text-xs animate-pulse">Loading detailed candidate records...</div>
 ) : (
 <div className="space-y-4 text-xs">
 <div className="grid grid-cols-2 ga">
 <div>
 <span className=" block">Email Address</span>
 <span className="font-medium dark:">
 {studentDetails?.email || selectedApp.email || 'Not provided'}
 </span>
 </div>
 <div>
 <span className=" block">Mobile Number</span>
 <span className="font-medium dark:">
 {studentDetails?.mobileNumber || selectedApp.mobileNumber || 'Not provided'}
 </span>
 </div>
 <div>
 <span className=" block">SSLC Percentage</span>
 <span className="font-mono dark:">
 {studentDetails?.sslcPercentage ? `${studentDetails.sslcPercentage}%` : 'Not provided'}
 </span>
 </div>
 <div>
 <span className=" block">HSC Percentage</span>
 <span className="font-mono dark:">
 {studentDetails?.hscPercentage ? `${studentDetails.hscPercentage}%` : 'Not provided'}
 </span>
 </div>
 </div>

 {studentDetails?.skills && studentDetails.skills.length > 0 && (
 <div>
 <span className=" block mb-1">Technical Skills</span>
 <div className="flex flex-wrap ga.5">
 {studentDetails.skills.map((sk, i) => (
 <span key={i} className=" .5 text-[11px] dark: rounded border dark:">
 {sk}
 </span>
 ))}
 </div>
 </div>
 )}

 {/* Resume Action */}
 <div className=" border dark: rounded-md flex items-center justify-between">
 <div className="flex items-center space-x-2">
 <BookOpen size={16} className="" />
 <div>
 <p className="font-semibold dark:">Candidate Resume</p>
 <p className="text-[11px] ">Official document submitted for recruitment</p>
 </div>
 </div>
 {(studentDetails?.resumeLink || selectedApp.resumeLink) ? (
 <a
 href={studentDetails?.resumeLink || selectedApp.resumeLink}
 target="_blank"
 rel="noreferrer"
 className="inline-flex items-center space-x-1 .5 text-xs font-medium text-white dark: rounded hover:opacity-90"
 >
 <Download size={13} />
 <span>Download PDF</span>
 </a>
 ) : (
 <span className="text-xs ">Not uploaded</span>
 )}
 </div>

 {/* Full Profile Direct Navigation */}
 <div className="pt-2">
 <button
 onClick={() => navigate(`/org-manager/students/${selectedApp.studentId || selectedApp.userId || selectedApp.id}`)}
 className="w-full text-xs font-semibold rounded dark: border dark: hover: dark:hover: transition-colors flex items-center justify-center space-x-2"
 >
 <span>Open Full Student Profile Page</span>
 <ExternalLink size={13} />
 </button>
 </div>
 </div>
 )}
 </div>
 </div>
 </div>
 )}
 </div>
 );
};
