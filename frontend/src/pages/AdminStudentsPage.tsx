import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, Filter, Eye, GraduationCap, Building2 } from 'lucide-react';
import { StudentProfile } from '../types';
import { profileApi } from '../services/api';

export const AdminStudentsPage: React.FC = () => {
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
      console.error('Error loading students:', err);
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
    <div className="page-wrapper">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold flex items-center space-x-2 text-primary">
            <GraduationCap className="text-brand" size={22} />
            <span>Student Candidates Directory</span>
          </h1>
          <p className="text-sm text-secondary mt-1">
            Complete database of student candidates across departments and programs
          </p>
        </div>
        <div className="flex items-center space-x-3 text-xs">
          <span className="px-3 py-1.5 rounded-full border border-border text-primary font-mono font-medium">
            Total Candidates: {students.length}
          </span>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search candidate by name, roll no, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input pl-9"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto justify-end text-sm">
          <Filter size={14} className="text-secondary" />
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="form-select"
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

      {/* High density data table */}
      <div className="card table-container">
        {loading ? (
          <div className="text-center py-8 text-secondary">Loading student directory...</div>
        ) : filteredStudents.length === 0 ? (
          <div className="text-center py-8 text-secondary">No student candidates found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Candidate Name</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Graduation</th>
                  <th>CGPA</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s) => (
                  <tr key={s.id || s.userId || s.rollNumber}>
                    <td>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center font-bold text-brand">
                          {s.name ? s.name.charAt(0).toUpperCase() : 'S'}
                        </div>
                        <div>
                          <p className="font-semibold text-primary">{s.name || 'Student Candidate'}</p>
                          <p className="text-xs text-secondary">{s.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="font-mono">{s.rollNumber || 'N/A'}</td>
                    <td>{s.department || 'Computer Science'}</td>
                    <td className="font-mono">Batch {s.graduationYear || 2026}</td>
                    <td className="font-mono font-semibold">
                      {s.ugCgpa !== undefined && s.ugCgpa !== null ? s.ugCgpa.toFixed(2) : 'N/A'}
                    </td>
                    <td>
                      <span className="status-badge active">
                        {s.placementStatus || 'ELIGIBLE'}
                      </span>
                    </td>
                    <td className="text-right">
                      <button
                        onClick={() => navigate(`/org-admin/students/${s.id || s.userId}`)}
                        className="btn btn-secondary btn-sm"
                      >
                        <Eye size={14} />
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
