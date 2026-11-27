import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import StatsOverview from './components/StatsOverview';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { loadTasksFromStorage, saveTasksToStorage } from './services/storage';

export default function App() {
  // Load tasks from localStorage on initial render
  const [tasks, setTasks] = useState(() => loadTasksFromStorage());
  const [editingTask, setEditingTask] = useState(null);

  // Sync to localStorage whenever tasks change
  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  // Handler: Create Task
  const handleCreateTask = (taskData) => {
    const newTask = {
      _id: Date.now().toString(),
      title: taskData.title,
      description: taskData.description || '',
      status: 'pending',
      priority: taskData.priority || 'medium',
      dueDate: taskData.dueDate || null,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  // Handler: Update Task
  const handleUpdateTask = (taskData) => {
    if (!editingTask) return;

    setTasks((prev) =>
      prev.map((t) =>
        t._id === editingTask._id
          ? {
              ...t,
              title: taskData.title,
              description: taskData.description,
              priority: taskData.priority,
              dueDate: taskData.dueDate,
              updatedAt: new Date().toISOString(),
            }
          : t
      )
    );
    setEditingTask(null);
  };

  // Handler: Toggle Task Status (pending <-> completed)
  const handleToggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t._id === id
          ? {
              ...t,
              status: t.status === 'completed' ? 'pending' : 'completed',
              updatedAt: new Date().toISOString(),
            }
          : t
      )
    );
  };

  // Handler: Delete Task
  const handleDeleteTask = (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this task?');
    if (!confirmed) return;

    setTasks((prev) => prev.filter((t) => t._id !== id));
    if (editingTask && editingTask._id === id) {
      setEditingTask(null);
    }
  };

  // Calculate live statistics
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const pendingCount = totalCount - completedCount;

  return (
    <div className="app-wrapper">
      <Navbar taskCount={totalCount} completedCount={completedCount} />

      <main className="main-content">
        <div className="container">
          {/* Quick Stats Overview */}
          <StatsOverview
            total={totalCount}
            completed={completedCount}
            pending={pendingCount}
          />

          {/* Main Dashboard Layout */}
          <div className="dashboard-grid">
            <div>
              <TaskForm
                onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                editingTask={editingTask}
                onCancelEdit={() => setEditingTask(null)}
                isSubmitting={false}
              />
            </div>

            <div>
              <TaskList
                tasks={tasks}
                loading={false}
                onToggleStatus={handleToggleStatus}
                onEdit={(task) => {
                  setEditingTask(task);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onDelete={handleDeleteTask}
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            <strong>TaskMaster</strong> — Task Management Platform
          </p>
        </div>
      </footer>
    </div>
  );
}
