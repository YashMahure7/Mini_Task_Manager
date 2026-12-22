const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

// GET /api/tasks - Fetch all tasks (newest first)
router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// GET /api/tasks/:id - Fetch a single task by ID
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// POST /api/tasks - Create a new task
router.post('/', async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !title.trim()) {
      res.status(400);
      throw new Error('Task title is required');
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      status: status || 'Pending',
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

// PUT /api/tasks/:id - Update task details or status
router.put('/:id', async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const existingTask = await Task.findById(req.params.id);
    if (!existingTask) {
      res.status(404);
      throw new Error('Task not found');
    }

    if (title !== undefined) {
      if (!title.trim()) {
        res.status(400);
        throw new Error('Task title cannot be empty');
      }
      existingTask.title = title.trim();
    }

    if (description !== undefined) {
      existingTask.description = description.trim();
    }

    if (status !== undefined) {
      existingTask.status = status;
    }

    const updatedTask = await existingTask.save();
    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
