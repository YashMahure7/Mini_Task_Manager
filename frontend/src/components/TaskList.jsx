import TaskItem from './TaskItem';

function TaskList({ tasks, filter, onToggleStatus, onEdit, onDelete }) {
  if (tasks.length === 0) {
    const emptyMessage =
      filter === 'All'
        ? 'No tasks yet. Add your first task above to get started!'
        : `No ${filter.toLowerCase()} tasks found.`;

    return (
      <div className="card empty-state">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
