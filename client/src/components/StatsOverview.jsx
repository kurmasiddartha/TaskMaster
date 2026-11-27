import React from 'react';

export default function StatsOverview({ total, completed, pending }) {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-icon total">📋</div>
        <div className="stat-info">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon pending">⏳</div>
        <div className="stat-info">
          <div className="stat-value">{pending}</div>
          <div className="stat-label">Pending Tasks</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon completed">✅</div>
        <div className="stat-info">
          <div className="stat-value">{completed}</div>
          <div className="stat-label">Completed Tasks</div>
        </div>
      </div>
    </div>
  );
}
