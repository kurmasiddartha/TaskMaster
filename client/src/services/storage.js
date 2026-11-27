const STORAGE_KEY = 'taskmaster_tasks';

// Initial sample tasks if user opens the app for the first time
const DEFAULT_TASKS = [
  {
    _id: 'task-1',
    title: 'Explore TaskMaster features',
    description: 'Try adding, editing, filtering, and completing tasks',
    status: 'completed',
    priority: 'high',
    dueDate: '2026-11-28',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'task-2',
    title: 'Plan weekly deliverables',
    description: 'Break down goals into actionable daily tasks',
    status: 'pending',
    priority: 'medium',
    dueDate: '2026-11-30',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'task-3',
    title: 'Review team backlog',
    description: 'Organize high priority items for the upcoming sprint',
    status: 'pending',
    priority: 'low',
    dueDate: '2026-12-02',
    createdAt: new Date().toISOString(),
  },
];

/**
 * Load tasks from localStorage (or fallback to defaults on first visit)
 */
export const loadTasksFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TASKS));
      return DEFAULT_TASKS;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.error('Failed to read tasks from localStorage:', error);
    return DEFAULT_TASKS;
  }
};

/**
 * Save tasks array to localStorage
 */
export const saveTasksToStorage = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks to localStorage:', error);
  }
};
