
export default function Sidebar() {
  return (
    <>
      {/* Mobile navigation */}
      <header className="md:hidden w-full bg-[#12372A] text-white px-5 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">
            TaskFlow<span className="text-green-400">.</span>
          </h1>

          <span className="text-xs text-green-200">
            WORKSPACE
          </span>
        </div>
      </header>

      {/* Desktop and tablet sidebar */}
      <aside className="hidden md:flex md:w-52 lg:w-60 xl:w-64 bg-[#12372A] text-white p-5 lg:p-6 flex-col shrink-0 md:min-h-screen">

        <div className="mb-12">
          <h1 className="text-2xl font-bold">
            TaskFlow<span className="text-green-400">.</span>
          </h1>

          <p className="text-green-200 text-xs mt-1">
            WORKSPACE MANAGEMENT
          </p>
        </div>

        <p className="text-xs text-green-300 uppercase tracking-widest mb-4">
          Menu
        </p>

        <nav className="space-y-2">
          <div className="bg-[#24533F] p-3 rounded-xl text-sm font-medium">
            Dashboard
          </div>

          <div className="text-green-100 p-3 rounded-xl hover:bg-[#24533F] text-sm cursor-pointer">
            My Tasks
          </div>

          <div className="text-green-100 p-3 rounded-xl hover:bg-[#24533F] text-sm cursor-pointer">
            Completed
          </div>
        </nav>

        <div className="mt-auto bg-[#24533F] rounded-xl p-4">
          <p className="text-sm font-semibold">
            Your Workspace
          </p>

          <p className="text-xs text-green-200 mt-2 leading-5">
            Stay organized and manage your daily progress.
          </p>
        </div>

        <p className="text-xs text-green-300 mt-6">
          TaskFlow © 2026
        </p>

      </aside>
    </>
  );
}
