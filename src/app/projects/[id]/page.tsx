// src/app/projects/[id]/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useProjectStore, Task } from "@/store/useProjectStore";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { DropResult } from "@hello-pangea/dnd";
import Link from "next/link";

// Dynamic import to fix the Turbopack/SSR error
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

export default function ProjectBoard({ params }: { params: { id: string } }) {
  const { projects, tasks, addTask, updateTaskStatus, deleteTask } =
    useProjectStore();

  const project = projects.find((p) => p.id === params.id);
  const projectTasks = tasks[params.id] || [];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumn, setActiveColumn] = useState<Task["status"]>("TODO");
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] =
    useState<Task["priority"]>("MEDIUM");

  // Fix hydration error for Zustand persist
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;
  if (!project)
    return (
      <div className="p-10 text-center text-zinc-500">Project not found</div>
    );

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;

    // Dropped in the same place
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    // We update the status based on the column it was dropped into
    updateTaskStatus(
      project.id,
      draggableId,
      destination.droppableId as Task["status"],
    );
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(project.id, {
      title: newTaskTitle,
      description: "",
      priority: newTaskPriority,
      status: activeColumn,
    });
    setNewTaskTitle("");
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-[#2C2B30] p-6 md:p-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/projects"
          className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
        >
          <svg
            className="h-5 w-5 text-zinc-600 dark:text-zinc-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </Link>
        <div>
          <h1 className="text-3xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
            {project.name}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {project.description}
          </p>
        </div>
      </div>

      {/* Kanban Board */}
      {isMounted && (
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLUMNS.map((col) => {
              const columnTasks = projectTasks.filter(
                (t) => t.status === col.id,
              );

              return (
                <div key={col.id} className="flex flex-col gap-4">
                  {/* Column Header */}
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold font-[Nunito_Sans] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {col.title}{" "}
                      <span className="ml-2 bg-zinc-200 dark:bg-zinc-800 px-2 py-0.5 rounded-full text-xs">
                        {columnTasks.length}
                      </span>
                    </h2>
                    <button
                      onClick={() => {
                        setActiveColumn(col.id);
                        setIsModalOpen(true);
                      }}
                      className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800"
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
                    </button>
                  </div>

                  {/* Droppable Area */}
                  <Droppable droppableId={col.id}>
                    {(provided, snapshot) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={`flex flex-col gap-3 min-h-[400px] rounded-2xl border-2 border-dashed p-2 transition-colors ${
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
                                style={{ ...provided.draggableProps.style }}
                                className={`group rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 cursor-grab active:cursor-grabbing hover:border-[#F58F7C]/50 transition-colors ${
                                  snapshot.isDragging
                                    ? "rotate-2 scale-105 shadow-xl ring-2 ring-[#F58F7C]"
                                    : ""
                                }`}
                              >
                                <div className="flex justify-between items-start mb-2">
                                  <span
                                    className={`rounded-md px-2 py-1 text-[10px] font-bold ${
                                      task.priority === "HIGH"
                                        ? "bg-red-100 text-red-600"
                                        : task.priority === "MEDIUM"
                                          ? "bg-amber-100 text-amber-600"
                                          : "bg-emerald-100 text-emerald-600"
                                    }`}
                                  >
                                    {task.priority}
                                  </span>
                                  <button
                                    onClick={() =>
                                      deleteTask(project.id, task.id)
                                    }
                                    className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 transition-opacity"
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
                                <p className="text-sm font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                                  {task.title}
                                </p>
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
                Add New Task
              </h2>
              <form onSubmit={handleCreateTask} className="flex flex-col gap-4">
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
                    onChange={(e) => setNewTaskPriority(e.target.value as any)}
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
