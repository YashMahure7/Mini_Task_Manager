import { useEffect, useState } from 'react';

function TaskForm({ onSubmit, editingTask, onCancelEdit, isSubmitting }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setValidationError('');
    } else {
      setTitle('');
      setDescription('');
      setValidationError('');
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setValidationError('Please enter a task title.');
      return;
    }

    setValidationError('');
    const success = await onSubmit({
      title: title.trim(),
      description: description.trim(),
    });

    if (success && !editingTask) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <section className="card form-card">
      <h2 className="section-title">
        {editingTask ? 'Edit Task' : 'Add New Task'}
      </h2>

      <form onSubmit={handleSubmit} className="task-form" noValidate>
        <div className="form-group">
          <label htmlFor="task-title">
            Task Title <span className="required">*</span>
          </label>
          <input
            id="task-title"
            type="text"
            placeholder="e.g., Complete MERN assignment"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (validationError) setValidationError('');
            }}
            disabled={isSubmitting}
          />
          {validationError && (
            <p className="field-error" role="alert">
              {validationError}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="task-description">Description (Optional)</label>
          <textarea
            id="task-description"
            rows="3"
            placeholder="Add extra details about this task..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Saving...'
              : editingTask
                ? 'Update Task'
                : 'Add Task'}
          </button>

          {editingTask && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
