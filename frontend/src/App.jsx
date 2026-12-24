import { useState, useEffect } from "react";
import "./App.css";

const API = import.meta.env.VITE_API_URL;

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  // Compute task counts for the summary
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "Completed").length;
  const pendingTasks = totalTasks - completedTasks;

  // Fetch all tasks
  async function fetchTasks() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Unable to fetch tasks");
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update task
  async function saveTask(e) {
    e.preventDefault();
    setError("");

    if (!title.trim() || !dueDate) {
      setError("Title and due date are required.");
      return;
    }

    try {
      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title.trim(),
            description,
            dueDate,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save task");
      }

      resetForm();
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  // Reset form
  function resetForm() {
    setTitle("");
    setDescription("");
    setDueDate("");
    setEditingId(null);
  }

  // Edit task
  function editTask(task) {
    setTitle(task.title);
    setDescription(task.description);
    setDueDate(task.dueDate.slice(0, 10));
    setEditingId(task._id);
    setError("");
  }

  // Mark task as completed
  async function completeTask(id) {
    setError("");

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "Completed",
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to complete task");
      }

      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete task
  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;

    setError("");

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete task");
      }

      if (editingId === id) resetForm();

      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Student Task Manager</h1>
      <p>Organize your assignments and daily tasks.</p>

      {error && <p className="error">{error}</p>}

      <form onSubmit={saveTask} className="task-form">
        <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>

        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
        />

        <textarea
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <button type="submit">
          {editingId ? "Update Task" : "Add Task"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <div className="task-summary">
        <div className="summary-card">
          <span className="summary-value">{totalTasks}</span>
          <span className="summary-label">Total</span>
        </div>

        <div className="summary-card pending">
          <span className="summary-value">{pendingTasks}</span>
          <span className="summary-label">Pending</span>
        </div>

        <div className="summary-card completed">
          <span className="summary-value">{completedTasks}</span>
          <span className="summary-label">Completed</span>
        </div>
      </div>

      <h2>My Tasks ({tasks.length})</h2>

      {tasks.length === 0 && <p>No tasks available.</p>}

      <div className="task-list">
        {tasks.map((task) => (
          <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>Due Date: {task.dueDate.slice(0, 10)}</p>

            <p>Status: {task.status}</p>

            <div className="actions">
              {task.status !== "Completed" && (
                <button onClick={() => completeTask(task._id)}>
                  Complete
                </button>
              )}

              <button onClick={() => editTask(task)}>
                Edit
              </button>

              <button onClick={() => deleteTask(task._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;