// src/app/tasks/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";
import { DropResult } from "@hello-pangea/dnd";
import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/page";
import { useProjectStore, Task } from "@/store/useProjectStore";

// Dynamic imports to fix Next.js SSR errors with @hello-pangea/dnd
const DragDropContext = dynamic(
  () => import("@hello-pangea/dnd").then((mod) => mod.DragDropContext),
  { ssr: false },
);
const Droppable = dynamic(
  () => import("@hello-pangea/dnd").then((mod) => mod.Droppable),
  { ssr: false },
);
const Draggable = dynamic(
  () => import("@hello-pangea/dnd").then((mod) => mod.Draggable),
  { ssr: false },
);

const COLUMNS = [
  { id: "TODO", title: "To Do" },
  { id: "IN_PROGRESS", title: "In Progress" },
  { id: "DONE", title: "Done" },
] as const;

export default function TasksPage() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { projects, tasks, addTask, updateTaskStatus, deleteTask } =
    useProjectStore();

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] =
    useState<Task["priority"]>("MEDIUM");
  const [selectedProjectId, setSelectedProjectId] = useState("");

  // Hydration fix
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
    // Automatically select the first project if one exists
    if (projects.length > 0) setSelectedProjectId(projects[0].id);
  }, [projects]);

  if (!isMounted) return null;

  // AGGREGATE ALL TASKS FROM ALL PROJECTS
  const allTasks = Object.entries(tasks).flatMap(([projectId, projectTasks]) =>
    projectTasks.map((task) => ({
      ...task,
      projectId,
      projectName:
        projects.find((p) => p.id === projectId)?.name || "Unknown Project",
    })),
  );

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    // Find the task to get its projectId
    const task = allTasks.find((t) => t.id === draggableId);
    if (task) {
      // Update the status in the Zustand store
      updateTaskStatus(
        task.projectId,
        task.id,
        destination.droppableId as Task["status"],
      );
    }
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !selectedProjectId) return;

    addTask(selectedProjectId, {
      title: newTaskTitle,
      description: "",
      priority: newTaskPriority,
      status: "TODO", // Default to To Do
    });

    setNewTaskTitle("");
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] dark:bg-[#2C2B30] transition-colors duration-500">
      <Navbar />

      <div className="flex flex-1 pt-16">
        <Sidebar
          isExpanded={isSidebarExpanded}
          setIsExpanded={setIsSidebarExpanded}
        />

        <main
          className="flex-1 w-full transition-all duration-300 ease-in-out p-6 md:p-8"
          style={{ marginLeft: isSidebarExpanded ? "260px" : "80px" }}
        >
          <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                  Global Task Board
                </h1>
                <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                  All tasks across every project in your workspace.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                disabled={projects.length === 0}
                className="flex items-center justify-center gap-2 rounded-full bg-[#F58F7C] px-5 py-2.5 text-sm font-semibold font-[Nunito_Sans] text-[#2C2B30] shadow-md transition-all hover:bg-[#F2C4CE] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                {projects.length === 0 ? "Create a Project First" : "Add Task"}
              </button>
            </div>

            {/* Kanban Board */}
            {allTasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-24 rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/20"
              >
                <div className="h-20 w-20 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
                  <svg
                    className="h-10 w-10 text-zinc-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-2">
                  No tasks found
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 max-w-sm text-center">
                  You don't have any tasks yet. Create a project and start
                  adding tasks to see them here.
                </p>
              </motion.div>
            ) : (
              <DragDropContext onDragEnd={handleDragEnd}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {COLUMNS.map((col) => {
                    const columnTasks = allTasks.filter(
                      (t) => t.status === col.id,
                    );

                    return (
                      <div key={col.id} className="flex flex-col gap-4">
                        {/* Column Header */}
                        <div className="flex items-center justify-between px-2">
                          <h2 className="text-sm font-bold font-[Nunito_Sans] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {col.title}{" "}
                            <span className="ml-2 bg-zinc-200 dark:bg-zinc-800 px-2.5 py-0.5 rounded-full text-xs text-zinc-700 dark:text-zinc-300">
                              {columnTasks.length}
                            </span>
                          </h2>
                        </div>

                        {/* Droppable Area */}
                        <Droppable droppableId={col.id}>
                          {(provided, snapshot) => (
                            <div
                              {...provided.droppableProps}
                              ref={provided.innerRef}
                              className={`flex flex-col gap-3 min-h-[500px] rounded-2xl border-2 border-dashed p-3 transition-colors ${
                                snapshot.isDraggingOver
                                  ? "border-[#F58F7C] bg-[#F58F7C]/5"
                                  : "border-zinc-200 dark:border-zinc-800/50"
                              }`}
                            >
                              {columnTasks.map((task, index) => (
                                <Draggable
                                  key={task.id}
                                  draggableId={task.id}
                                  index={index}
                                >
                                  {(provided, snapshot) => (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      style={{
                                        ...provided.draggableProps.style,
                                      }}
                                      className={`group rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 cursor-grab active:cursor-grabbing hover:border-[#F58F7C]/50 transition-colors ${
                                        snapshot.isDragging
                                          ? "rotate-2 scale-105 shadow-xl ring-2 ring-[#F58F7C]"
                                          : ""
                                      }`}
                                    >
                                      <div className="flex justify-between items-start mb-3">
                                        <span
                                          className={`rounded-md px-2 py-1 text-[10px] font-bold ${
                                            task.priority === "HIGH"
                                              ? "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400"
                                              : task.priority === "MEDIUM"
                                                ? "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
                                                : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400"
                                          }`}
                                        >
                                          {task.priority}
                                        </span>

                                        <button
                                          onClick={() =>
                                            deleteTask(task.projectId, task.id)
                                          }
                                          className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-opacity p-1"
                                        >
                                          <svg
                                            className="h-3.5 w-3.5"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                          >
                                            <path
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              d="M6 18L18 6M6 6l12 12"
                                            />
                                          </svg>
                                        </button>
                                      </div>

                                      <p
                                        className={`text-sm font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-3 ${task.status === "DONE" && "line-through opacity-60"}`}
                                      >
                                        {task.title}
                                      </p>

                                      {/* Link to the specific project */}
                                      <Link
                                        href={`/projects/${task.projectId}`}
                                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-[#F58F7C] dark:text-zinc-400 transition-colors"
                                      >
                                        <svg
                                          className="h-3 w-3"
                                          fill="none"
                                          viewBox="0 0 24 24"
                                          stroke="currentColor"
                                          strokeWidth="2"
                                        >
                                          <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                                          />
                                        </svg>
                                        {task.projectName}
                                      </Link>
                                    </div>
                                  )}
                                </Draggable>
                              ))}
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                      </div>
                    );
                  })}
                </div>
              </DragDropContext>
            )}
          </div>
        </main>
      </div>

      {/* CREATE TASK MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md rounded-2xl bg-[#FAF9F6] p-6 shadow-2xl dark:bg-[#2C2B30] border border-zinc-200 dark:border-zinc-800"
            >
              <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-4">
                Add Task to Project
              </h2>

              <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
                    Select Project
                  </label>
                  <select
                    value={selectedProjectId}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
                    Task Title
                  </label>
                  <input
                    autoFocus
                    required
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="e.g. Design new homepage"
                    className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
                    Priority
                  </label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) =>
                      setNewTaskPriority(e.target.value as Task["priority"])
                    }
                    className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#2C2B30] px-5 py-2 text-sm font-semibold text-white dark:bg-[#F58F7C] dark:text-[#2C2B30]"
                  >
                    Create Task
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
