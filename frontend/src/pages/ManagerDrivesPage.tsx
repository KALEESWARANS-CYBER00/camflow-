import React, { useEffect, useState } from 'react';
import { managerDriveApi } from '../services/api';
import { PlacementDrive } from '../types';
import {
 CalendarCheck,
 Building,
 Clock,
 MapPin,
 CheckCircle2,
} from 'lucide-react';

export const ManagerDrivesPage: React.FC = () => {
 const [drives, setDrives] = useState<PlacementDrive[]>([]);
 const [loading, setLoading] = useState(true);
 const [activeTab, setActiveTab] = useState<string>('ALL');
 const [selectedDrive, setSelectedDrive] = useState<PlacementDrive | null>(null);

 useEffect(() => {
 fetchDrives();
 }, []);

 const fetchDrives = async () => {
 try {
 setLoading(true);
 const res = await managerDriveApi.getDrives();
 if (res.success && res.data) {
 setDrives(res.data);
 }
 } catch (err) {
 console.error('Failed to fetch drives:', err);
 } finally {
 setLoading(false);
 }
 };

 const handleUpdateStatus = async (driveId: string, newStatus: string) => {
 try {
 const res = await managerDriveApi.updateDriveStatus(driveId, newStatus);
 if (res.success) {
 setDrives((prev) =>
 prev.map((d) => (d.id === driveId ? { ...d, status: newStatus as any } : d))
 );
 }
 } catch (err) {
 console.error('Failed to update drive status:', err);
 }
 };

 const filteredDrives = drives.filter(
 (d) => activeTab === 'ALL' || d.status === activeTab
 );

 return (
 <div className="space-y-6 ">
 {/* Top Banner */}
 <div className="flex flex-col sm:flex-row sm:items-center justify-between ga border-b dark: pb-4">
 <div>
 <h1 className="text-xl font-bold dark: flex items-center space-x-2">
 <CalendarCheck className=" dark:" size={22} />
 <span>Placement Drive Operations</span>
 </h1>
 <p className="text-xs dark: mt-1">
 Manage campus placement drives, monitor candidate funnels, and track hiring stats
 </p>
 </div>
 <span className=".5 text-xs font-mono font-semibold rounded dark: border dark:">
 Total Drives: {drives.length}
 </span>
 </div>

 {/* Filter Tabs */}
 <div className="flex items-center space-x-2 text-xs">
 <button
 onClick={() => setActiveTab('ALL')}
 className={` .5 font-semibold rounded transition-colors ${
 activeTab === 'ALL'
 ? ' text-white dark:'
 : ' dark: hover:'
 }`}
 >
 All Drives ({drives.length})
 </button>
 <button
 onClick={() => setActiveTab('SCHEDULED')}
 className={` .5 font-semibold rounded transition-colors ${
 activeTab === 'SCHEDULED'
 ? ' text-white dark:'
 : ' dark: hover:'
 }`}
 >
 Scheduled / In Progress
 </button>
 <button
 onClick={() => setActiveTab('DRIVE_COMPLETED')}
 className={` .5 font-semibold rounded transition-colors ${
 activeTab === 'DRIVE_COMPLETED'
 ? ' text-white dark:'
 : ' dark: hover:'
 }`}
 >
 Completed
 </button>
 </div>

 {/* Drives Cards Container */}
 <div className="space-y-4">
 {loading ? (
 <div className=" text-center text-xs ">Loading drives from MongoDB...</div>
 ) : filteredDrives.length === 0 ? (
 <div className=" text-center text-xs border border-dashed dark: rounded-lg">
 No placement drives scheduled or completed.
 </div>
 ) : (
 filteredDrives.map((d) => (
 <div
 key={d.id}
 className=" border dark: rounded-lg space-y-4"
 >
 <div className="flex flex-col sm:flex-row sm:items-center justify-between ga">
 <div>
 <div className="flex items-center space-x-2">
 <h3 className="text-base font-bold dark:">{d.jobTitle}</h3>
 <span className=" .5 text-[10px] font-mono font-semibold rounded dark: border dark:">
 {d.status.replace(/_/g, ' ')}
 </span>
 </div>
 <div className="flex flex-wrap items-center ga text-xs dark: mt-1">
 <span className="flex items-center space-x-1 font-semibold dark:">
 <Building size={14} className="" />
 <span>{d.companyName}</span>
 </span>
 {d.driveDate && (
 <span className="flex items-center space-x-1">
 <Clock size={14} className="" />
 <span>Date: {d.driveDate}</span>
 </span>
 )}
 {d.venue && (
 <span className="flex items-center space-x-1">
 <MapPin size={14} className="" />
 <span>{d.venue}</span>
 </span>
 )}
 </div>
 </div>

 <div className="flex items-center space-x-2">
 {d.status === 'SCHEDULED' && (
 <button
 onClick={() => handleUpdateStatus(d.id, 'DRIVE_COMPLETED')}
 className=" .5 text-xs font-semibold rounded bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center space-x-1"
 >
 <CheckCircle2 size={13} />
 <span>Mark Completed</span>
 </button>
 )}
 <button
 onClick={() => setSelectedDrive(d)}
 className=" .5 text-xs font-semibold rounded border dark: dark: hover:"
 >
 Drive Details & Stats
 </button>
 </div>
 </div>

 {/* Conversion Stats */}
 <div className="grid grid-cols-2 sm:grid-cols-5 ga rounded-md border dark: text-center text-xs">
 <div>
 <span className="text-[10px] font-mono uppercase font-bold">Applicants</span>
 <p className="text-sm font-bold dark:">{d.totalApplicants || 0}</p>
 </div>
 <div>
 <span className="text-[10px] font-mono uppercase font-bold">Shortlisted</span>
 <p className="text-sm font-bold dark:">{d.shortlistedCount || 0}</p>
 </div>
 <div>
 <span className="text-[10px] font-mono uppercase font-bold">Selected</span>
 <p className="text-sm font-bold dark:">{d.selectedCount || 0}</p>
 </div>
 <div>
 <span className="text-[10px] font-mono uppercase font-bold">Offers Issued</span>
 <p className="text-sm font-bold dark:">{d.offersCount || 0}</p>
 </div>
 <div>
 <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 font-bold">Placed</span>
 <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{d.placedCount || 0}</p>
 </div>
 </div>
 </div>
 ))
 )}
 </div>

 {/* Drive Modal */}
 {selectedDrive && (
 <div className="fixed inset-0 /60 backdrop-blur-sm z-50 flex items-center justify-center ">
 <div className=" rounded-lg max-w-lg w-full border dark: shadow-xl overflow-hidden">
 <div className=" text-white flex items-center justify-between">
 <div>
 <span className="text-[10px] font-mono uppercase font-bold">Drive Overview</span>
 <h3 className="text-sm font-bold">{selectedDrive.jobTitle}</h3>
 </div>
 <button onClick={() => setSelectedDrive(null)} className=" hover:text-white text-lg">×</button>
 </div>

 <div className=" space-y-3 text-xs">
 <div className="grid grid-cols-2 ga">
 <div className=" rounded border dark:">
 <span className="text-[10px] font-mono uppercase font-bold">Company</span>
 <p className="font-bold dark: mt-0.5">{selectedDrive.companyName}</p>
 </div>
 <div className=" rounded border dark:">
 <span className="text-[10px] font-mono uppercase font-bold">Venue</span>
 <p className="font-bold dark: mt-0.5">{selectedDrive.venue || 'Campus Auditorium'}</p>
 </div>
 </div>
 </div>

 <div className=" border-t dark: flex justify-end">
 <button
 onClick={() => setSelectedDrive(null)}
 className=" .5 text-xs font-semibold rounded border dark: dark:"
 >
 Close
 </button>
 </div>
 </div>
 </div>
 )}
 </div>
 );
};
