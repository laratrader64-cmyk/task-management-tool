
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, toggleTask, deleteTask }) {
  return (
    <section className="w-full min-w-0 mb-8">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-800">
            Your Tasks
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Keep track of your daily activities.
          </p>
        </div>

        <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-2 rounded-full w-fit">
          {tasks.length} Tasks
        </span>

      </div>

      {tasks.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-xl p-8 text-center">
          <h3 className="text-lg font-semibold text-gray-700">
            No tasks yet
          </h3>

          <p className="text-sm text-gray-400 mt-2">
            Start by creating your first task.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      )}

    </section>
  );
}
