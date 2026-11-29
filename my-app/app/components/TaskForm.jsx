
export default function TaskForm({
  title,
  setTitle,
  description,
  setDescription,
  addTask,
}) {
  return (
    <div className="w-full min-w-0 bg-white border border-gray-100 rounded-xl p-4 sm:p-6 shadow-sm mb-8">

      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-800">
          Create a New Task
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Add a new activity to your workspace.
        </p>
      </div>

      <form onSubmit={addTask} className="space-y-5">

        <div className="min-w-0">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Task Title
          </label>

          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full min-w-0 border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            required
          />
        </div>

        <div className="min-w-0">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Description (Optional)
          </label>

          <textarea
            placeholder="Add more details about this task..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full min-w-0 border border-gray-200 rounded-lg p-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100 resize-y"
            rows="3"
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto bg-[#176B45] text-white px-7 py-3 rounded-lg text-sm font-semibold hover:bg-[#105638] transition"
        >
          + Create Task
        </button>

      </form>
    </div>
  );
}
