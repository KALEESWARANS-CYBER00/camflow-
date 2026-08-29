import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, AlertCircle, Sparkles, Edit3 } from 'lucide-react';

interface Props {
  editLink: string;
}

export const ProfileCompletionCard: React.FC<Props> = ({ editLink }) => {
  const { profileCompletion } = useAuth();

  if (!profileCompletion) return null;

  const { percentage, status, missingRequiredFields, completedRequiredCount, totalRequiredCount } = profileCompletion;
  const isComplete = status === 'COMPLETE';

  return (
    <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid var(--camflow-orange)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={20} color="var(--camflow-orange)" />
          <h3 className="card-title" style={{ fontSize: '1.1rem' }}>Profile Completion Status</h3>
        </div>
        <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
          {percentage}%
        </span>
      </div>

      {/* Fiery Sunset Progress Bar */}
      <div className="completion-bar-container" style={{ marginBottom: '1rem' }}>
        <div
          className="completion-bar-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          {isComplete ? (
            <p style={{ color: '#059669', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, fontSize: '0.9rem' }}>
              <CheckCircle2 size={18} /> Required profile information is 100% complete!
            </p>
          ) : (
            <div>
              <p style={{ color: 'var(--camflow-brick)', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, fontSize: '0.9rem' }}>
                <AlertCircle size={18} /> Attention: Complete missing required fields to unlock placement features.
              </p>
              {missingRequiredFields && missingRequiredFields.length > 0 && (
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                  <strong>Missing Required Fields ({completedRequiredCount}/{totalRequiredCount}):</strong> {missingRequiredFields.join(', ')}
                </p>
              )}
            </div>
          )}
        </div>

        <Link to={editLink} className="btn btn-primary btn-sm">
          <Edit3 size={15} /> Edit Profile
        </Link>
      </div>
    </div>
  );
};
