function SearchFilter({
  search,
  setSearch,
  filter,
  setFilter,
  sort,
  setSort,
}) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 border rounded-lg p-3"
      />

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border rounded-lg p-3"
      >
        <option>All</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border rounded-lg p-3"
      >
        <option>Newest</option>
        <option>Oldest</option>
      </select>
    </div>
  );
}

export default SearchFilter;