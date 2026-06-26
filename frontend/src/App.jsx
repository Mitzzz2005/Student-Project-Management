import { useEffect, useState } from "react";
import API from "./services/api";
import Dashboard from "./pages/Dashboard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Newest");

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await API.get("/tasks");

      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  const addTask = (task) => {
    setTasks((prevTasks) => [task, ...prevTasks]);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-slate-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

          <h2 className="mt-6 text-2xl font-bold text-gray-700">
            Loading Tasks...
          </h2>
        </div>
      </div>
    );
  }

  if (!loading && tasks.length === 0) {
    return (
      <>
        <div className="min-h-screen flex justify-center items-center bg-slate-100">
          <div className="text-center">
            <h1 className="text-5xl mb-4">📋</h1>

            <h2 className="text-3xl font-bold text-gray-700">
              No Tasks Found
            </h2>

            <p className="text-gray-500 mt-2">
              Add your first project to get started.
            </p>
          </div>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={2000}
        />
      </>
    );
  }

  return (
    <>
      <Dashboard
        tasks={tasks}
        addTask={addTask}
        deleteTask={deleteTask}
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />
    </>
  );
}

export default App;