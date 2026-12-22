function TaskItem({ task, onToggleStatus, onEdit, onDelete }) {
  const isCompleted = task.status === 'Completed';

  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className={`task-card ${isCompleted ? 'task-completed' : ''}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span
          className={`status-badge ${
            isCompleted ? 'badge-completed' : 'badge-pending'
          }`}
        >
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span className="task-date">Created: {formattedDate}</span>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className={`btn btn-sm ${
            isCompleted ? 'btn-outline' : 'btn-success'
          }`}
          onClick={() => onToggleStatus(task)}
        >
          {isCompleted ? 'Mark Pending' : 'Mark Completed'}
        </button>

        <button
          type="button"
          className="btn btn-sm btn-secondary"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          type="button"
          className="btn btn-sm btn-danger"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
