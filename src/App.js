import React, { useState } from "react";
import "./App.css"; // Make sure this is imported

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const newItem = {
      id: Date.now(),
      text: newTask,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };
    setTasks([...tasks, newItem]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const pendingCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <div className="card">
        <h1>📝 To-Do List</h1>

        <form onSubmit={addTask} className="form">
          <input
            type="text"
            placeholder="Enter task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <div className="summary">
          {pendingCount} pending, {completedCount} completed
        </div>

        <div className="section">
          <h2 className="pending">⏳ Pending</h2>
          <ul>
            {tasks.filter((t) => !t.completed).map((task) => (
              <li key={task.id} className="task">
                <div>
                  <span>{task.text}</span>
                  <div className="timestamp">{task.createdAt}</div>
                </div>
                <div className="actions">
                  <button onClick={() => toggleTask(task.id)}>✅</button>
                  <button onClick={() => deleteTask(task.id)}>🗑️</button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="section">
          <div className="completed-header">
            <h2 className="completed">✅ Completed</h2>
            {completedCount > 0 && (
              <button className="clear" onClick={clearCompleted}>
                Clear All
              </button>
            )}
          </div>
          <ul>
            {tasks.filter((t) => t.completed).map((task) => (
              <li key={task.id} className="task completed-task">
                <div>
                  <span>{task.text}</span>
                  <div className="timestamp">{task.createdAt}</div>
                </div>
                <button onClick={() => toggleTask(task.id)}>🔄</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;