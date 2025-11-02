import React from "react";
import TaskForm from "./TaskForm";
import useTasks from "./UseTasks";
import { ThemeProvider } from "./ThemeContext";
import ThemeToggleButton from "./ToggleButton";
import "./App.css";

function AppContent() {
  const { tasks, addTask, toggleTaskDone, deleteTask } = useTasks();

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📝 Task Manager</h1>
        <ThemeToggleButton />
      </header>

      <main className="main-content">
        <TaskForm onAddTask={addTask} />

        <div className="task-section">
          <h2>Your Tasks</h2>
          {tasks.length === 0 ? (
            <p className="empty-state">No tasks yet — add one above!</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-card ${task.completed ? "completed" : ""}`}
                >
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="task-actions">
                    <button
                      onClick={() => toggleTaskDone(task.id)}
                      className="done-btn"
                    >
                      {task.completed ? "Undo" : "Mark Done"}
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
