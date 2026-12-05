// src/app/projects/page.tsx
"use client";

import React, { useState } from "react";
import { useProjectStore } from "@/store/useProjectStore";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar/page";
import Sidebar from "@/components/Sidebar/Sidebar";

export default function ProjectsPage() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { projects, addProject, deleteProject } = useProjectStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDesc, setNewProjectDesc] = useState("");

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    addProject({ name: newProjectName, description: newProjectDesc });
    setNewProjectName("");
    setNewProjectDesc("");
    setIsModalOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] dark:bg-[#2C2B30] transition-colors duration-500">
      <Sidebar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
      />

      <main
        className="flex-1 w-full flex flex-col transition-all duration-300 ease-in-out"
        style={{ marginLeft: isSidebarExpanded ? "260px" : "80px" }}
      >
        <Navbar />

        <div className="p-6 md:p-8 flex-1">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                Your Projects
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Manage and organize your team's work.
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="rounded-full bg-[#F58F7C] px-5 py-2.5 text-sm font-semibold font-[Nunito_Sans] text-[#2C2B30] shadow-md hover:bg-[#F2C4CE] transition-all"
            >
              + New Project
            </button>
          </div>

          {/* EMPTY STATE */}
          {projects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center h-[60vh] rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/20"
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
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-2">
                No projects yet
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 max-w-sm text-center">
                Get started by creating your first project. You can add tasks,
                assign them to team members, and track progress.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="rounded-full bg-[#2C2B30] px-6 py-3 text-sm font-semibold font-[Nunito_Sans] text-white hover:bg-zinc-800 dark:bg-[#F58F7C] dark:text-[#2C2B30] transition-all"
              >
                Create First Project
              </button>
            </motion.div>
          ) : (
            /* PROJECTS GRID */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="group relative rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm hover:shadow-md transition-all dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <Link
                    href={`/projects/${project.id}`}
                    className="block h-full"
                  >
                    <h3 className="text-lg font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 group-hover:text-[#F58F7C] transition-colors mb-2">
                      {project.name}
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
                      {project.description || "No description provided."}
                    </p>
                    <div className="mt-6 flex items-center justify-between text-xs text-zinc-400">
                      <span>
                        Created{" "}
                        {new Date(project.createdAt).toLocaleDateString()}
                      </span>
                      <span className="text-[#F58F7C] font-semibold group-hover:underline">
                        Open Project →
                      </span>
                    </div>
                  </Link>
                  {/* Delete Button (Shows on hover) */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      deleteProject(project.id);
                    }}
                    className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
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
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* CREATE PROJECT MODAL */}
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
                Create New Project
              </h2>
              <form
                onSubmit={handleCreateProject}
                className="flex flex-col gap-4"
              >
                <div>
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
                    Project Name
                  </label>
                  <input
                    autoFocus
                    required
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    placeholder="e.g. Q4 Marketing Campaign"
                    className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
                    Description (Optional)
                  </label>
                  <textarea
                    value={newProjectDesc}
                    onChange={(e) => setNewProjectDesc(e.target.value)}
                    placeholder="What is this project about?"
                    rows={3}
                    className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white resize-none"
                  />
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
                    Create Project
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
