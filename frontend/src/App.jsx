import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from './services/taskService';

const FILTERS = ['All', 'Pending', 'Completed'];

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load tasks. Please make sure the backend server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleFormSubmit = async (taskData) => {
    try {
      setIsSubmitting(true);
      setError('');

      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        setEditingTask(null);
      } else {
        await createTask(taskData);
      }

      await fetchTasks();
      return true;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to save the task. Please try again.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (task) => {
    const nextStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    try {
      setError('');
      await updateTask(task._id, { status: nextStatus });
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to update task status. Please try again.'
      );
    }
  };

  const handleDeleteTask = async (taskId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this task?'
    );
    if (!confirmed) return;

    try {
      setError('');
      await deleteTask(taskId);
      if (editingTask && editingTask._id === taskId) {
        setEditingTask(null);
      }
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to delete the task. Please try again.'
      );
    }
  };

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((task) => task.status === 'Pending').length;
  const completedTasks = tasks.filter(
    (task) => task.status === 'Completed'
  ).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <div className="container navbar-content">
          <div>
            <h1 className="app-title">Mini Task Manager</h1>
            <p className="app-subtitle">
              Organize and track your daily tasks effortlessly
            </p>
          </div>
        </div>
      </header>

      <main className="container main-content">
        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="error-close"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              &times;
            </button>
          </div>
        )}

        <section className="summary-grid" aria-label="Task summary">
          <div className="summary-card">
            <span className="summary-label">Total Tasks</span>
            <strong className="summary-value">{totalTasks}</strong>
          </div>
          <div className="summary-card summary-pending">
            <span className="summary-label">Pending</span>
            <strong className="summary-value">{pendingTasks}</strong>
          </div>
          <div className="summary-card summary-completed">
            <span className="summary-label">Completed</span>
            <strong className="summary-value">{completedTasks}</strong>
          </div>
        </section>

        <TaskForm
          onSubmit={handleFormSubmit}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
          isSubmitting={isSubmitting}
        />

        <section className="tasks-section">
          <div className="tasks-toolbar">
            <h2 className="section-title">Your Tasks</h2>
            <div className="filter-group" role="group" aria-label="Filter tasks">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`filter-btn ${filter === item ? 'active' : ''}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="card loading-state">
              <div className="spinner" aria-hidden="true" />
              <p>Loading tasks...</p>
            </div>
          ) : (
            <TaskList
              tasks={filteredTasks}
              filter={filter}
              onToggleStatus={handleToggleStatus}
              onEdit={(task) => {
                setEditingTask(task);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onDelete={handleDeleteTask}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
