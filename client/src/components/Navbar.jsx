import React from 'react';

export default function Navbar({ taskCount, completedCount }) {
  const percent = taskCount > 0 ? Math.round((completedCount / taskCount) * 100) : 0;

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand-wrapper">
          <div className="brand-icon">✓</div>
          <div>
            <h1 className="brand-title">TaskMaster</h1>
            <p className="brand-subtitle">MERN Task Management Platform</p>
          </div>
        </div>

        {taskCount > 0 && (
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
              {percent}% Completed
            </span>
            <div
              style={{
                width: '120px',
                height: '6px',
                background: '#e2e8f0',
                borderRadius: '3px',
                marginTop: '4px',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: `${percent}%`,
                  height: '100%',
                  background: 'var(--success)',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
