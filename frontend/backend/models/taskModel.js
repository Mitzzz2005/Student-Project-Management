const db = require("../config/db");

// Get all tasks
const getAllTasks = (callback) => {
  db.query("SELECT * FROM tasks ORDER BY id DESC", callback);
};

// Create task
const createTask = (task, callback) => {
  const sql =
    "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)";

  db.query(
    sql,
    [task.title, task.description, task.status],
    callback
  );
};

// Delete task
const deleteTask = (id, callback) => {
  db.query("DELETE FROM tasks WHERE id = ?", [id], callback);
};

// Update task
const updateTask = (id, task, callback) => {
  const sql =
    "UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?";

  db.query(
    sql,
    [task.title, task.description, task.status, id],
    callback
  );
};

module.exports = {
  getAllTasks,
  createTask,
  deleteTask,
  updateTask,
};