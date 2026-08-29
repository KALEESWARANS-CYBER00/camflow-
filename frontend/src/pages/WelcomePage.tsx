import React from 'react';
import { Link } from 'react-router-dom';
import { DotGridBackground } from '../components/DotGridBackground';
import { Flame, ArrowRight, ShieldCheck, GraduationCap, Building2, BarChart3, Users, CheckCircle2, UserCheck, Briefcase } from 'lucide-react';

export const WelcomePage: React.FC = () => {
 return (
 <div style={{ backgroundColor: '#0D0D0D', minHeight: '100vh', width: '100vw', color: '#F5F5F5', position: 'relative', overflowX: 'hidden' }}>
 {/* React Bits Subtle Background */}
 <DotGridBackground dotSize={1.5} gap={24} dotColor="rgba(255, 255, 255, 0.08)" />

 {/* Navigation Header */}
 <header
 style={{
 position: 'sticky',
 top: 0,
 zIndex: 50,
 height: '60px',
 borderBottom: '1px solid #292929',
 backgroundColor: 'rgba(9, 6, 4, 0.85)',
 backdropFilter: 'blur(12px)',
 display: 'flex',
 alignItems: 'center',
 justifyContent: 'space-between',
 padding: '0 2rem',
 }}
 >
 <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
 <div
 style={{
 width: '32px',
 height: '32px',
 borderRadius: '6px',
 backgroundColor: 'rgba(200, 105, 28, 0.18)',
 border: '1px solid #363636',
 display: 'flex',
 alignItems: 'center',
 justifyContent: 'center',
 color: 'var(--accent)',
 }}
 >
 <Flame size={18} />
 </div>
 <div>
 <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F5F5F5', letterSpacing: '-0.02em' }}>CamFlow</span>
 <span style={{ fontSize: '0.7rem', color: '#858585', marginLeft: '0.5rem', fontFamily: 'var(--font-mono)' }}>v1.0.0</span>
 </div>
 </div>

 <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
 <Link
 to="/login"
 style={{
 padding: '0.45rem 1rem',
 fontSize: '0.85rem',
 fontWeight: 500,
 color: '#F5F5F5',
 backgroundColor: '#151515',
 border: '1px solid #292929',
 borderRadius: '6px',
 textDecoration: 'none',
 transition: 'all 0.15s ease',
 }}
 >
 Sign In
 </Link>
 <Link
 to="/register/student"
 style={{
 padding: '0.45rem 1rem',
 fontSize: '0.85rem',
 fontWeight: 500,
 color: '#FFFFFF',
 backgroundColor: 'var(--accent)',
 border: 'none',
 borderRadius: '6px',
 textDecoration: 'none',
 display: 'inline-flex',
 alignItems: 'center',
 gap: '0.35rem',
 transition: 'all 0.15s ease',
 }}
 >
 Student Register <ArrowRight size={14} />
 </Link>
 </div>
 </header>

 {/* Main Content Area */}
 <main style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem' }}>
 {/* Hero Section */}
 <section style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 5rem auto' }}>
 

 <h1
 style={{
 fontSize: '3.25rem',
 fontWeight: 800,
 letterSpacing: '-0.04em',
 lineHeight: 1.15,
 color: '#F5F5F5',
 marginBottom: '1.25rem',
 }}
 >
 Institutional Placement & Recruitment Governance
 </h1>

 <p
 style={{
 fontSize: '1.1rem',
 color: '#B3B3B3',
 lineHeight: 1.6,
 maxWidth: '680px',
 margin: '0 auto 2.5rem auto',
 }}
 >
 A high-performance placement operating system powering multi-tenant campus workflows, real-time application tracking, corporate partner drives, and student profile management.
 </p>

 <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
 <Link
 to="/login"
 style={{
 height: '44px',
 padding: '0 1.5rem',
 fontSize: '0.9rem',
 fontWeight: 600,
 color: '#FFFFFF',
 backgroundColor: 'var(--accent)',
 borderRadius: '6px',
 textDecoration: 'none',
 display: 'inline-flex',
 alignItems: 'center',
 gap: '0.5rem',
 boxShadow: '0 4px 14px rgba(200, 105, 28, 0.35)',
 }}
 >
 Access Workspace Portal <ArrowRight size={16} />
 </Link>

 <Link
 to="/register/recruiter"
 style={{
 height: '44px',
 padding: '0 1.5rem',
 fontSize: '0.9rem',
 fontWeight: 500,
 color: '#F5F5F5',
 backgroundColor: '#151515',
 border: '1px solid #292929',
 borderRadius: '6px',
 textDecoration: 'none',
 display: 'inline-flex',
 alignItems: 'center',
 gap: '0.5rem',
 }}
 >
 Recruiter Registration
 </Link>
 </div>
 </section>

 {/* Feature Cards Grid */}
 <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
 <div
 style={{
 backgroundColor: '#151515',
 border: '1px solid #292929',
 borderRadius: '8px',
 padding: '1.75rem',
 display: 'flex',
 flexDirection: 'column',
 gap: '0.75rem',
 }}
 >
 <div style={{ width: '38px', height: '38px', borderRadius: '6px', backgroundColor: '#1A1A1A', border: '1px solid #363636', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
 <ShieldCheck size={20} />
 </div>
 <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#F5F5F5' }}>RBAC & Multi-Tenant Isolation</h3>
 <p style={{ fontSize: '0.85rem', color: '#858585', lineHeight: 1.5 }}>
 Enterprise security model supporting Organization Admins, Placement Managers, Team Members, Students, and External Corporate Recruiters.
 </p>
 </div>

 <div
 style={{
 backgroundColor: '#151515',
 border: '1px solid #292929',
 borderRadius: '8px',
 padding: '1.75rem',
 display: 'flex',
 flexDirection: 'column',
 gap: '0.75rem',
 }}
 >
 <div style={{ width: '38px', height: '38px', borderRadius: '6px', backgroundColor: '#1A1A1A', border: '1px solid #363636', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3FB950' }}>
 <GraduationCap size={20} />
 </div>
 <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#F5F5F5' }}>Student Portal Automation</h3>
 <p style={{ fontSize: '0.85rem', color: '#858585', lineHeight: 1.5 }}>
 Dynamic profile completion engine, academic tracking, resume submission, and real-time job application lifecycle management.
 </p>
 </div>

 <div
 style={{
 backgroundColor: '#151515',
 border: '1px solid #292929',
 borderRadius: '8px',
 padding: '1.75rem',
 display: 'flex',
 flexDirection: 'column',
 gap: '0.75rem',
 }}
 >
 <div style={{ width: '38px', height: '38px', borderRadius: '6px', backgroundColor: '#1A1A1A', border: '1px solid #363636', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#58A6FF' }}>
 <Building2 size={20} />
 </div>
 <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#F5F5F5' }}>Corporate Partner Drives</h3>
 <p style={{ fontSize: '0.85rem', color: '#858585', lineHeight: 1.5 }}>
 Seamless company onboarding, job approval workflows, drive scheduling, and candidate shortlist dispatching.
 </p>
 </div>

 <div
 style={{
 backgroundColor: '#151515',
 border: '1px solid #292929',
 borderRadius: '8px',
 padding: '1.75rem',
 display: 'flex',
 flexDirection: 'column',
 gap: '0.75rem',
 }}
 >
 <div style={{ width: '38px', height: '38px', borderRadius: '6px', backgroundColor: '#1A1A1A', border: '1px solid #363636', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D29922' }}>
 <BarChart3 size={20} />
 </div>
 <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#F5F5F5' }}>Live Analytics & Audit Logs</h3>
 <p style={{ fontSize: '0.85rem', color: '#858585', lineHeight: 1.5 }}>
 MongoDB aggregation telemetry, placement funnel metrics, audit logging, and automated batch CSV student imports.
 </p>
 </div>
 </section>

 {/* Role Portal Quick Gateway */}
 <section
 style={{
 backgroundColor: '#111111',
 border: '1px solid #292929',
 borderRadius: '10px',
 padding: '2.5rem',
 textAlign: 'center',
 }}
 >
 <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#F5F5F5', marginBottom: '0.5rem' }}>
 Ready to access your workspace?
 </h2>
 <p style={{ fontSize: '0.9rem', color: '#858585', marginBottom: '2rem' }}>
 Select your role portal to sign in or create an institutional account.
 </p>

 <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
 <Link to="/login" className="btn btn-secondary" style={{ padding: '0.6rem 1.25rem' }}>
 <UserCheck size={15} /> Sign In to Portal
 </Link>
 <Link to="/register/student" className="btn btn-primary" style={{ padding: '0.6rem 1.25rem' }}>
 <GraduationCap size={15} /> Student Registration
 </Link>
 <Link to="/register/recruiter" className="btn btn-dark" style={{ padding: '0.6rem 1.25rem' }}>
 <Briefcase size={15} /> Recruiter Onboarding
 </Link>
 </div>
 </section>
 </main>

 {/* Minimal Footer */}
 <footer style={{ borderTop: '1px solid #292929', padding: '2rem 1.5rem', textAlign: 'center', fontSize: '0.8rem', color: '#666666' }}>
 <p>© 2026 CamFlow Platform • Campus Placement Operations. All rights reserved.</p>
 </footer>
 </div>
 );
};
