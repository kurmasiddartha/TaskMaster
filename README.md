# TaskMaster — Task Management Platform

TaskMaster is a modern, responsive, and minimal task management application built with **React.js & Vite**.

All task data is persisted locally in the browser using **`localStorage`** with zero external dependencies, zero database setup, and minimal code complexity.

---

## 🚀 Features

- **Complete CRUD Operations**:
  - **Create**: Add tasks with title, description, priority (`low`, `medium`, `high`), and due date.
  - **View / Search**: Filter tasks by status (*All*, *Pending*, *Completed*), priority, or search keywords.
  - **Update**: Edit existing tasks in-place with instant pre-filled values.
  - **Delete**: Remove tasks with confirmation.
- **Task Completion Tracking**:
  - One-click toggle between `pending` and `completed` states.
  - Visual status updates (strikethrough styling, dynamic badges, completion progress bar).
- **Instant Persistence via `localStorage`**:
  - Tasks persist across browser refreshes and sessions.
  - Zero backend servers, databases, or API configuration required.
- **Clean Statistics Overview**:
  - Real-time counters for Total Tasks, Pending Tasks, and Completed Tasks.
  - Dynamic completion percentage bar.

---

## 📁 Project Structure

```
TaskMaster/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Header with branding & progress bar
│   │   │   ├── StatsOverview.jsx # 3-card summary of tasks
│   │   │   ├── TaskForm.jsx      # Create & Edit task form
│   │   │   ├── TaskItem.jsx      # Task card with toggle, edit & delete
│   │   │   └── TaskList.jsx      # Filter tabs, search bar & task list
│   │   ├── services/
│   │   │   └── storage.js        # Minimal localStorage helper (read/write)
│   │   ├── App.jsx               # Main state management & CRUD handlers
│   │   ├── index.css             # Modern custom CSS
│   │   └── main.jsx              # React DOM entry point
│   ├── index.html
│   ├── vite.config.js            # Vite configuration
│   └── package.json              # Frontend dependencies
├── package.json                  # Root runner script
└── README.md                     # Documentation
```

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
cd client
npm install
```

### 2. Run the Application
```bash
npm run dev
```

Open **`http://localhost:3000`** in your browser.
