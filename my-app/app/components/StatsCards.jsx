
export default function StatsCards({ total, completed, pending }) {
  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">

      <div className="min-w-0 bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
        <p className="text-sm text-gray-500">Total Tasks</p>
        <h2 className="text-3xl font-bold text-gray-800 mt-3">
          {total}
        </h2>
        <p className="text-xs text-gray-400 mt-3">
          All tasks in your workspace
        </p>
      </div>

      <div className="min-w-0 bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
        <p className="text-sm text-gray-500">Completed Tasks</p>
        <h2 className="text-3xl font-bold text-green-700 mt-3">
          {completed}
        </h2>
        <p className="text-xs text-green-600 mt-3">
          Successfully completed
        </p>
      </div>

      <div className="min-w-0 bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
        <p className="text-sm text-gray-500">Pending Tasks</p>
        <h2 className="text-3xl font-bold text-orange-500 mt-3">
          {pending}
        </h2>
        <p className="text-xs text-orange-500 mt-3">
          Waiting to be completed
        </p>
      </div>

      <div className="min-w-0 bg-white border border-gray-100 rounded-xl p-5 shadow-sm sm:col-span-2 lg:col-span-3">

        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="font-semibold text-gray-800">
              Overall Progress
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Your task completion rate
            </p>
          </div>

          <span className="text-xl font-bold text-green-700">
            {progress}%
          </span>
        </div>

        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-green-700 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

    </div>
  );
}
