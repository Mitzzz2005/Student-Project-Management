import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import SearchFilter from "../components/SearchFilter";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard({
  tasks,
  addTask,
  deleteTask,
  search,
  setSearch,
  filter,
  setFilter,
  sort,
  setSort,
}) {
  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || task.status === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) =>
      sort === "Newest" ? b.id - a.id : a.id - b.id
    );

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <Header />

      <StatsCard tasks={tasks} />

      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      <TaskForm addTask={addTask} />

      <div className="space-y-6 mt-8">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            deleteTask={deleteTask}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;