import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi, orgApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Organization } from '../types';
import { UserPlus, ShieldCheck } from 'lucide-react';

export const StudentRegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [organizationId, setOrganizationId] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [graduationYear, setGraduationYear] = useState<number>(2026);
  const [mobileNumber, setMobileNumber] = useState('');
  
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    orgApi.getPublicOrgs().then((res) => {
      if (res.success && res.data) {
        setOrganizations(res.data);
        if (res.data.length > 0) {
          setOrganizationId(res.data[0].id || '');
        }
      }
    }).catch((e) => console.error(e));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authApi.register({
        name,
        email,
        password,
        role: 'STUDENT',
        organizationId,
        rollNumber,
        department,
        graduationYear,
        mobileNumber,
      });

      if (res.success && res.data) {
        login(res.data.token, res.data.user, res.data.profileCompletion);
        navigate('/student/dashboard');
      } else {
        setError(res.error?.message || 'Registration failed.');
      }
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Registration failed. Check details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '85vh', padding: '2rem 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '520px' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div className="logo-icon" style={{ margin: '0 auto 1rem auto', width: '44px', height: '44px' }}>
            <ShieldCheck size={26} color="#ffffff" />
          </div>
          <h2 style={{ fontSize: '1.5rem' }}>Student Registration</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            Create your CamFlow student account
          </p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Arun Kumar"
              required
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arun@abc.edu"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password *</label>
              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                minLength={6}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Institution / Organization *</label>
            <select
              className="form-select"
              value={organizationId}
              onChange={(e) => setOrganizationId(e.target.value)}
              required
            >
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.collegeName} ({org.campusName})
                </option>
              ))}
            </select>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Roll Number / Student ID *</label>
              <input
                type="text"
                className="form-input"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="21CS001"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Department *</label>
              <select
                className="form-select"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                required
              >
                <option value="Computer Science & Engineering">Computer Science & Eng</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics & Communication">Electronics & Comm</option>
                <option value="Electrical & Electronics">Electrical & Electronics</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
              </select>
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Graduation Year *</label>
              <select
                className="form-select"
                value={graduationYear}
                onChange={(e) => setGraduationYear(Number(e.target.value))}
              >
                <option value={2024}>2024</option>
                <option value={2025}>2025</option>
                <option value={2026}>2026</option>
                <option value={2027}>2027</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <input
                type="tel"
                className="form-input"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="+91 9876543210"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            <UserPlus size={18} />
            {loading ? 'Creating Student Account...' : 'Register Student Account'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
};
