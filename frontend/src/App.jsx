
import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Authentication
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const endpoint = isLogin
        ? "/api/auth/login"
        : "/api/auth/register";

      const response = await API.post(endpoint, form);

      if (!isLogin) {
        setMessage("Registration successful! Please login.");
        setIsLogin(true);
        setForm({ name: "", email: "", password: "" });
      } else {
        localStorage.setItem("token", response.data.token);
        setToken(response.data.token);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Authentication failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // Load tasks
  const loadTasks = async () => {
    try {
      const response = await API.get("/api/tasks");
      setTasks(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to load tasks."
      );

      if (error.response?.status === 401) {
        logout();
      }
    }
  };

  useEffect(() => {
    if (token) {
      loadTasks();
    }
  }, [token]);

  // Add or update task
  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (editingId) {
        await API.put(`/api/tasks/${editingId}`, taskForm);
        setMessage("Task updated successfully!");
      } else {
        await API.post("/api/tasks", taskForm);
        setMessage("Task created successfully!");
      }

      setTaskForm({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending",
        dueDate: "",
      });

      setEditingId(null);
      await loadTasks();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save task."
      );
    } finally {
      setLoading(false);
    }
  };
  

  // Edit task
  const editTask = (task) => {
    setEditingId(task._id);

    setTaskForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete task
  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await API.delete(`/api/tasks/${id}`);
      setMessage("Task deleted successfully!");
      await loadTasks();
    } catch (error) {
      setMessage("Unable to delete task.");
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setTasks([]);
    setMessage("");
  };

  
// Dashboard calculations

const total = tasks.length;

const pending = tasks.filter(
  (task) => task.status === "Pending"
).length;

const progress = tasks.filter(
  (task) => task.status === "In Progress"
).length;

const completed = tasks.filter(
  (task) => task.status === "Completed"
).length;

const completionPercentage =
  total === 0 ? 0 : Math.round((completed / total) * 100);

// Search, Filter and Sort Tasks
const filteredTasks = tasks
  .filter((task) => {
    const matchesStatus =
      filter === "All" || task.status === filter;

    const searchText = search.toLowerCase();

    const matchesSearch =
      task.title?.toLowerCase().includes(searchText) ||
      task.description?.toLowerCase().includes(searchText);

    return matchesStatus && matchesSearch;
  })

  .sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    }

    if (sortBy === "oldest") {
      return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
    }

    if (sortBy === "priority") {
      const priority = {
        High: 3,
        Medium: 2,
        Low: 1,
      };

      return priority[b.priority] - priority[a.priority];
    }

    if (sortBy === "dueDate") {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return new Date(a.dueDate) - new Date(b.dueDate);
    }

    return 0;
  });


  // Authentication screen
  if (!token) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>TaskFlow</h1>
          <p className="subtitle">
            Manage your work. Stay productive.
          </p>

          <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>

          <p className="description">
            {isLogin
              ? "Login to access your dashboard."
              : "Register to start managing your tasks."}
          </p>

          <form onSubmit={handleAuth}>
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />

            <input
              type={showPassword ? "text" : "password"}
              
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
              minLength={6}
            />
            <button
  type="button"
  className="password-toggle"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? "Hide Password" : "Show Password"}
</button>
            <button type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isLogin
                ? "Login"
                : "Create Account"}
            </button>
          </form>

          {message && <p className="message">{message}</p>}

          <p className="switch-text">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              className="switch-button"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </p>
        </div>
      </div>
    );
  }

 
// Main dashboard
return (
  <div className="dashboard">

    {/* Navbar */}
    <header className="navbar">
      <h1>TaskFlow</h1>

      <div className="nav-right">
        <span>My Workspace</span>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </header>

    <main className="dashboard-content">
    {message && <p className="message">{message}</p>}

      {/* Welcome */}
      <div className="welcome">
        <div>
          <h2>My Dashboard</h2>
          <p>Organize your work and achieve your goals.</p>
        </div>
      </div>

     

      {/* Dashboard Statistics */}
      <div className="stats-grid">

        <div className="stat-card">
          <span>Total Tasks</span>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <h2>{pending}</h2>
        </div>

        <div className="stat-card">
          <span>In Progress</span>
          <h2>{progress}</h2>
        </div>

        <div className="stat-card">
          <span>Completed</span>
          <h2>{completed}</h2>
        </div>

      </div>
      {/* Task Completion Progress */}
<section className="panel progress-panel">
  <div className="progress-heading">
    <h2>Task Completion</h2>
    <h2>{completionPercentage}%</h2>
  </div>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${completionPercentage}%` }}
    ></div>
  </div>

  <p>
    {completed} completed out of {total} total tasks
  </p>
</section>

      {/* Add New Task / Edit Task */}
      <section className="panel">

        <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>

        <form onSubmit={handleTaskSubmit}>

          <input
            type="text"
            placeholder="Task title"
            value={taskForm.title}
            onChange={(e) =>
              setTaskForm({
                ...taskForm,
                title: e.target.value,
              })
            }
            required
          />

          <textarea
            placeholder="Task description"
            value={taskForm.description}
            onChange={(e) =>
              setTaskForm({
                ...taskForm,
                description: e.target.value,
              })
            }
          />

          <div className="form-row">

            <select
              value={taskForm.priority}
              onChange={(e) =>
                setTaskForm({
                  ...taskForm,
                  priority: e.target.value,
                })
              }
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>

            <select
              value={taskForm.status}
              onChange={(e) =>
                setTaskForm({
                  ...taskForm,
                  status: e.target.value,
                })
              }
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <input
              type="date"
              value={taskForm.dueDate}
              onChange={(e) =>
                setTaskForm({
                  ...taskForm,
                  dueDate: e.target.value,
                })
              }
            />

          </div>

          <div className="form-buttons">

            <button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : editingId
                ? "Update Task"
                : "Add Task"}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null);
                  setTaskForm({
                    title: "",
                    description: "",
                    priority: "Medium",
                    status: "Pending",
                    dueDate: "",
                  });
                }}
              >
                Cancel
              </button>
            )}

          </div>

        </form>
      </section>

      {/* Task List */}
      <section className="panel">

        <div className="task-heading">
          <h2>My Tasks</h2>

          {/* Search, Filter and Sort */}
          <div className="task-controls">

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priority">High Priority First</option>
              <option value="dueDate">Due Date</option>
            </select>

          </div>
        </div>

        {/* Display Tasks */}
        {filteredTasks.length === 0 ? (

          <p className="empty">
            No tasks found. Add your first task above!
          </p>

        ) : (

          <div className="task-list">

            {filteredTasks.map((task) => (

              <div className="task-card" key={task._id}>

                <div className="task-details">

                  <h3>{task.title}</h3>

                  <p>
                    {task.description || "No description"}
                  </p>

                  <div className="task-meta">

                    <span
                      className={`status ${task.status.toLowerCase().replace(" ", "-")}`}
                    >
                      {task.status}
                    </span>

                    <span
                      className={`priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority} Priority
                    </span>

                    {task.dueDate && (
                      <span>
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}

                  </div>
                </div>

                {/* Task Actions */}
                <div className="task-actions">

                  <button
                    className="edit-btn"
                    onClick={() => editTask(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>

  </div>
);

}

export default App;
