import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Eye, GraduationCap } from 'lucide-react';
import { StudentProfile } from '../types';
import { profileApi } from '../services/api';

export const ManagerStudentsPage: React.FC = () => {
 const navigate = useNavigate();
 const [students, setStudents] = useState<StudentProfile[]>([]);
 const [loading, setLoading] = useState<boolean>(true);
 const [searchTerm, setSearchTerm] = useState<string>('');
 const [departmentFilter, setDepartmentFilter] = useState<string>('ALL');

 useEffect(() => {
 fetchStudents();
 }, []);

 const fetchStudents = async () => {
 try {
 setLoading(true);
 const res = await profileApi.getAllStudents();
 if (res.success && res.data) {
 setStudents(res.data);
 }
 } catch (err) {
 console.error('Error loading candidates:', err);
 } finally {
 setLoading(false);
 }
 };

 const departments = Array.from(new Set(students.map((s) => s.department).filter(Boolean)));

 const filteredStudents = students.filter((s) => {
 const matchesSearch =
 (s.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
 (s.rollNumber || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
 (s.email || '').toLowerCase().includes(searchTerm.toLowerCase());
 const matchesDept = departmentFilter === 'ALL' || s.department === departmentFilter;
 return matchesSearch && matchesDept;
 });

 return (
 <div className="space-y-6 ">
 <div className="flex flex-col sm:flex-row sm:items-center justify-between ga border-b dark: pb-4">
 <div>
 <h1 className="text-xl font-bold dark: flex items-center space-x-2">
 <GraduationCap className=" dark:" size={22} />
 <span>Assigned Candidate Profiles</span>
 </h1>
 <p className="text-xs dark: mt-1">
 Complete student profiles for candidates under your manager placement scope
 </p>
 </div>
 <div className="flex items-center space-x-3 text-xs">
 <span className=".5 rounded dark: border dark: font-mono font-medium">
 Assigned Candidates: {students.length}
 </span>
 </div>
 </div>

 <div className="flex flex-col sm:flex-row items-center justify-between ga">
 <div className="relative w-full sm:w-80">
 <Search size={15} className="absolute left-3 to/2 -translate-y-1/2 " />
 <input
 type="text"
 placeholder="Search candidates..."
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 className="w-full pl-9 pr-3 .5 text-xs border dark: rounded-md focus:outline-none focus:ring-1 focus:ring-slate-400 dark:"
 />
 </div>

 <div className="flex items-center space-x-2 w-full sm:w-auto justify-end text-xs">
 <Filter size={14} className="" />
 <select
 value={departmentFilter}
 onChange={(e) => setDepartmentFilter(e.target.value)}
 className=" border dark: dark: .5 rounded-md focus:outline-none text-xs"
 >
 <option value="ALL">All Departments ({departments.length})</option>
 {departments.map((dept) => (
 <option key={dept} value={dept}>
 {dept}
 </option>
 ))}
 </select>
 </div>
 </div>

 <div className=" border dark: rounded-lg overflow-hidden">
 {loading ? (
 <div className=" text-center text-xs ">Loading student directory...</div>
 ) : filteredStudents.length === 0 ? (
 <div className=" text-center text-xs ">No candidate profiles found.</div>
 ) : (
 <div className="overflow-x-auto">
 <table className="w-full text-left text-xs border-collapse">
 <thead>
 <tr className=" border-b dark: dark: font-semibold uppercase tracking-wider text-[11px]">
 <th className="">Candidate Name</th>
 <th className="">Roll Number</th>
 <th className="">Department</th>
 <th className="">Graduation</th>
 <th className="">CGPA</th>
 <th className="">Status</th>
 <th className=" text-right">Actions</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
 {filteredStudents.map((s) => (
 <tr key={s.id || s.userId || s.rollNumber} className="hover:/80 dark:hover:/40 transition-colors">
 <td className=" font-medium dark:">
 <div className="flex items-center space-x-2">
 <div className="w-7 h-7 rounded-full border dark: flex items-center justify-center font-bold dark: text-xs">
 {s.name ? s.name.charAt(0).toUpperCase() : 'S'}
 </div>
 <div>
 <p className="font-semibold dark:">{s.name || 'Student Candidate'}</p>
 <p className="text-[11px] ">{s.email}</p>
 </div>
 </div>
 </td>
 <td className=" font-mono font-medium dark:">
 {s.rollNumber || 'N/A'}
 </td>
 <td className=" dark:">
 {s.department || 'Computer Science'}
 </td>
 <td className=" dark: font-mono">
 Batch {s.graduationYear || 2026}
 </td>
 <td className=" font-mono dark: font-semibold">
 {s.ugCgpa !== undefined && s.ugCgpa !== null ? s.ugCgpa.toFixed(2) : 'N/A'}
 </td>
 <td className="">
 <span className=" .5 text-[10px] font-semibold rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
 {s.placementStatus || 'ELIGIBLE'}
 </span>
 </td>
 <td className=" text-right">
 <button
 onClick={() => navigate(`/org-manager/students/${s.id || s.userId}`)}
 className="inline-flex items-center space-x-1 .5 text-[11px] font-medium rounded border dark: dark: hover: dark:hover: transition-colors"
 >
 <Eye size={12} />
 <span>View Profile</span>
 </button>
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
