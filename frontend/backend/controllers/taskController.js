const Task = require("../models/taskModel");

// Get all tasks
const getTasks = (req, res) => {
  Task.getAllTasks((err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching tasks",
      });
    }

    res.status(200).json(results);
  });
};

// Create task
const createTask = (req, res) => {
  const { title, description, status } = req.body;

  // Validation
  if (!title || !title.trim()) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  if (!description || !description.trim()) {
    return res.status(400).json({
      message: "Description is required",
    });
  }

  if (!["Pending", "In Progress", "Completed"].includes(status)) {
    return res.status(400).json({
      message: "Invalid status",
    });
  }

  Task.createTask(
    {
      title: title.trim(),
      description: description.trim(),
      status,
    },
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Error creating task",
        });
      }

      res.status(201).json({
        id: result.insertId,
        title: title.trim(),
        description: description.trim(),
        status,
      });
    }
  );
};

// Delete task
const deleteTask = (req, res) => {
  const { id } = req.params;

  Task.deleteTask(id, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error deleting task",
      });
    }

    res.json({
      message: "Task deleted successfully",
    });
  });
};

// Update task
const updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  Task.updateTask(
    id,
    {
      title,
      description,
      status,
    },
    (err) => {
      if (err) {
        return res.status(500).json({
          message: "Error updating task",
        });
      }

      res.json({
        message: "Task updated successfully",
      });
    }
  );
};

module.exports = {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
};