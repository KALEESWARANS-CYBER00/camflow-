import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, CheckCircle, Edit3 } from 'lucide-react';

interface Props {
  editLink: string;
}

export const ProfileCompletionCard: React.FC<Props> = ({ editLink }) => {
  const { completion } = useAuth();
  if (!completion) return null;

  const isComplete = completion.status === 'COMPLETE';

  return (
    <div className="completion-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {isComplete ? (
              <CheckCircle color="#10b981" size={20} />
            ) : (
              <AlertTriangle color="#f59e0b" size={20} />
            )}
            Profile Completion Status: {completion.percentage}%
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {isComplete
              ? 'All required profile information is filled and verified.'
              : `${completion.completedRequiredCount} of ${completion.totalRequiredCount} required fields completed.`}
          </p>
        </div>

        <Link to={editLink} className="btn btn-secondary btn-sm">
          <Edit3 size={16} />
          Edit Profile
        </Link>
      </div>

      <div className="completion-bar-wrapper">
        <div 
          className="completion-bar-fill" 
          style={{ 
            width: `${completion.percentage}%`,
            background: isComplete ? 'linear-gradient(135deg, #10b981, #059669)' : 'var(--accent-gradient)' 
          }} 
        />
      </div>

      {!isComplete && completion.missingRequiredFields.length > 0 && (
        <div style={{ marginTop: '0.75rem' }}>
          <span style={{ fontSize: '0.8rem', color: '#fca5a5', fontWeight: 600 }}>Missing Required Fields:</span>
          <div className="missing-fields-list">
            {completion.missingRequiredFields.map((field) => (
              <span key={field} className="field-chip">
                ✗ {field}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
