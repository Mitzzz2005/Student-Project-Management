import API from "../services/api";
import { toast } from "react-toastify";

function TaskCard({ task, deleteTask, editTask }) {
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      `Delete "${task.title}"?`
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/tasks/${task.id}`);

      deleteTask(task.id);

      toast.success("Task Deleted Successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete task");
    }
  };

  const handleEdit = () => {
    if (editTask) {
      editTask(task);
    }
  };

  const getStatusColor = () => {
    switch (task.status) {
      case "Completed":
        return "bg-green-100 text-green-700";

      case "In Progress":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-red-100 text-red-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border p-5 hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-gray-800">
        {task.title}
      </h2>

      <p className="text-gray-600 mt-3">
        {task.description}
      </p>

      <div className="flex justify-between items-center mt-6">
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor()}`}
        >
          {task.status}
        </span>

        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
          >
            Edit
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;