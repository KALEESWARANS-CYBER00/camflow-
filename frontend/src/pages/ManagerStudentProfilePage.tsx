import React from 'react';
import { useParams } from 'react-router-dom';
import { StudentProfileView } from '../components/StudentProfileView';

export const ManagerStudentProfilePage: React.FC = () => {
 const { studentId } = useParams<{ studentId: string }>();

 if (!studentId) {
 return <div className=" text-sm text-red-500">Student ID is required.</div>;
 }

 return <StudentProfileView studentId={studentId} role="ORG_MANAGER" />;
};
