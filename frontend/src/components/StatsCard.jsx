function StatsCard({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const stats = [
    {
      title: "Total Projects",
      value: total,
      color: "bg-blue-500",
    },
    {
      title: "Completed",
      value: completed,
      color: "bg-green-500",
    },
    {
      title: "In Progress",
      value: inProgress,
      color: "bg-yellow-500",
    },
    {
      title: "Pending",
      value: pending,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {stats.map((item, index) => (
        <div
          key={index}
          className={`${item.color} text-white rounded-lg p-5 shadow-lg`}
        >
          <h2 className="text-lg font-semibold">
            {item.title}
          </h2>

          <p className="text-3xl font-bold mt-2">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default StatsCard;