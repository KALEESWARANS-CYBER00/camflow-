import React from 'react';

interface Props {
  onQuickLogin: (email: string) => void;
}

export const QuickTestLoginBar: React.FC<Props> = ({ onQuickLogin }) => {
  const accounts = [
    { label: '🎓 Student', email: 'student@camflow.test' },
    { label: '🏛️ Org Admin', email: 'admin@camflow.test' },
    { label: '👔 Org Manager', email: 'manager@camflow.test' },
    { label: '💼 Org Member', email: 'member@camflow.test' },
    { label: '🔍 Recruiter', email: 'recruiter@camflow.test' },
  ];

  return (
    <div className="quick-test-bar">
      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
        ⚡ Quick Development Test Login (Password: Password123!)
      </p>
      <div className="quick-test-buttons">
        {accounts.map((acc) => (
          <button
            key={acc.email}
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onQuickLogin(acc.email)}
          >
            {acc.label}
          </button>
        ))}
      </div>
    </div>
  );
};
