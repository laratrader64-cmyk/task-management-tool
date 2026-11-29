
"use client";

import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import StatsCards from "./components/StatsCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loaded, setLoaded] = useState(false);

  // Load tasks
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");

      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks);

        if (Array.isArray(parsedTasks)) {
          setTasks(parsedTasks);
        }
      }
    } catch {
      console.error("Unable to load tasks");
    }

    setLoaded(true);
  }, []);

  // Save tasks
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, loaded]);

  // Add task
  function addTask(e) {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };

    setTasks((previous) => [...previous, newTask]);

    setTitle("");
    setDescription("");
  }

  // Complete task
  function toggleTask(id) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete task
  function deleteTask(id) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  if (!loaded) {
    return <div className="p-5">Loading workspace...</div>;
  }

  return (
    <div className="min-h-screen w-full bg-[#F5F7F6] md:flex">

      <Sidebar />

      <main className="w-full min-w-0 flex-1 p-4 sm:p-6 md:p-6 lg:p-8 xl:p-10">

        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

          <div className="min-w-0">
            <p className="text-xs sm:text-sm text-green-700 font-semibold mb-2">
              WORKSPACE / OVERVIEW
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Dashboard
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Welcome back! Here is your task overview.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm w-fit max-w-full">
            <p className="text-xs text-gray-400">
              TODAY
            </p>

            <p className="text-sm font-semibold text-gray-700">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

        </header>

        {/* Statistics */}
        <StatsCards
          total={tasks.length}
          completed={completedTasks}
          pending={pendingTasks}
        />

        {/* Task Form */}
        <TaskForm
          title={title}
          setTitle={setTitle}
          description={description}
          setDescription={setDescription}
          addTask={addTask}
        />

        {/* Task List */}
        <TaskList
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />

      </main>
    </div>
  );
}
