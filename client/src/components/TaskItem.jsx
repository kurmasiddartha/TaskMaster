import React from 'react';

export default function TaskItem({ task, onToggleStatus, onEdit, onDelete }) {
  const isCompleted = task.status === 'completed';

  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={`task-item ${isCompleted ? 'completed' : ''}`}>
      {/* Toggle completion status button */}
      <button
        type="button"
        className={`toggle-btn ${isCompleted ? 'checked' : ''}`}
        title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
        onClick={() => onToggleStatus(task._id)}
      >
        {isCompleted && '✓'}
      </button>

      {/* Main task information */}
      <div className="task-content">
        <div className="task-header">
          <span className="task-title">{task.title}</span>
          <span className={`badge badge-${task.priority}`}>
            {task.priority}
          </span>
          <span className={`badge badge-status ${task.status}`}>
            {task.status}
          </span>
        </div>

        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}

        <div className="task-meta">
          {task.dueDate && (
            <span>📅 Due: {formatDueDate(task.dueDate)}</span>
          )}
          <span>
            🕒 Added {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Task actions: Edit and Delete */}
      <div style={{ display: 'flex', gap: '0.25rem' }}>
        <button
          type="button"
          className="btn-icon"
          title="Edit Task"
          onClick={() => onEdit(task)}
        >
          ✏️
        </button>
        <button
          type="button"
          className="btn-icon delete"
          title="Delete Task"
          onClick={() => onDelete(task._id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
