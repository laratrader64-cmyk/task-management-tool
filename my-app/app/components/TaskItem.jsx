
export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="w-full min-w-0 bg-white border border-gray-100 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

      <div className="flex items-start gap-3 min-w-0 flex-1">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-5 h-5 mt-1 accent-green-700 shrink-0"
        />

        <div className="min-w-0 flex-1">
          <h3 className={`font-semibold text-sm break-words ${
            task.completed
              ? "line-through text-gray-400"
              : "text-gray-800"
          }`}>
            {task.title}
          </h3>

          {task.description && (
            <p className="text-gray-500 text-sm mt-2 leading-6 break-words">
              {task.description}
            </p>
          )}

          <span className={`inline-block mt-3 text-xs font-semibold px-3 py-1 rounded-full ${
            task.completed
              ? "bg-green-100 text-green-700"
              : "bg-orange-100 text-orange-700"
          }`}>
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>

      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-sm text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg self-start sm:self-center shrink-0"
      >
        Delete
      </button>

    </div>
  );
}
