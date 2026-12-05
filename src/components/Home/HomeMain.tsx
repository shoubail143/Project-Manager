// src/components/Home/Homemain.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Sidebar from "../Sidebar/Sidebar";
import { useProjectStore, TeamMember } from "@/store/useProjectStore";
import Navbar from "../Navbar/page";

export default function Homemain() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { projects, tasks, teamMembers, addTeamMember, removeTeamMember } =
    useProjectStore();

  // Modal State
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("");

  // Hydration fix
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  // Real Stats Calculation
  const totalProjects = projects.length;
  let totalTasks = 0;
  let completedTasks = 0;

  Object.values(tasks).forEach((projectTasks) => {
    totalTasks += projectTasks.length;
    completedTasks += projectTasks.filter((t) => t.status === "DONE").length;
  });

  const statsData = [
    {
      title: "Active Projects",
      value: totalProjects.toString(),
      color: "emerald",
    },
    { title: "Total Tasks", value: totalTasks.toString(), color: "coral" },
    {
      title: "Completed Tasks",
      value: completedTasks.toString(),
      color: "blue",
    },
    {
      title: "Pending Tasks",
      value: (totalTasks - completedTasks).toString(),
      color: "amber",
    },
  ];

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim() || !newMemberRole.trim()) return;

    // Pick a random pastel color for the avatar
    const colors = [
      "bg-emerald-100 text-emerald-700",
      "bg-blue-100 text-blue-700",
      "bg-purple-100 text-purple-700",
      "bg-amber-100 text-amber-700",
      "bg-[#F2C4CE] text-[#2C2B30]",
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    addTeamMember({
      name: newMemberName,
      role: newMemberRole,
      status: "online", // Default to online
      color: randomColor,
    });

    setNewMemberName("");
    setNewMemberRole("");
    setIsTeamModalOpen(false);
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
                  Dashboard
                </h1>
                <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                  Welcome back. Here's an overview of your workspace.
                </p>
              </div>
              <Link
                href="/projects"
                className="flex items-center justify-center gap-2 rounded-full bg-[#F58F7C] px-5 py-2.5 text-sm font-semibold font-[Nunito_Sans] text-[#2C2B30] shadow-md transition-all hover:bg-[#F2C4CE] active:scale-95"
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
                Go to Projects
              </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {statsData.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`rounded-2xl border p-5 shadow-sm bg-white dark:bg-zinc-900/50 ${
                    stat.color === "emerald"
                      ? "border-emerald-100 dark:border-emerald-900/50"
                      : stat.color === "coral"
                        ? "border-[#F58F7C]/20 dark:border-[#F58F7C]/20"
                        : stat.color === "blue"
                          ? "border-blue-100 dark:border-blue-900/50"
                          : "border-amber-100 dark:border-amber-900/50"
                  }`}
                >
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 font-[Nunito_Sans]">
                    {stat.title}
                  </p>
                  <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mt-2">
                    {stat.value}
                  </h3>
                </motion.div>
              ))}
            </div>

            {/* BOTTOM SECTION: Projects & Team */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
              {/* Recent Projects (Spans 2 cols) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:col-span-2 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6 shrink-0">
                  <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                    Recent Projects
                  </h2>
                  <Link
                    href="/projects"
                    className="text-sm font-medium text-[#F58F7C] hover:underline"
                  >
                    View all →
                  </Link>
                </div>

                {projects.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-[200px] rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-800">
                    <p className="text-sm text-zinc-500 mb-4">
                      No projects created yet.
                    </p>
                    <Link
                      href="/projects"
                      className="text-sm font-semibold text-[#F58F7C] hover:underline"
                    >
                      Create one now
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.slice(0, 4).map((project) => (
                      <Link key={project.id} href={`/projects/${project.id}`}>
                        <div className="group rounded-xl border border-zinc-200 p-4 transition-all hover:border-[#F58F7C] hover:shadow-md dark:border-zinc-700 dark:hover:border-[#F58F7C]">
                          <h3 className="font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 group-hover:text-[#F58F7C] transition-colors mb-1">
                            {project.name}
                          </h3>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                            {project.description || "No description"}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Team Members (Spans 1 col) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="lg:col-span-1 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6 shrink-0">
                  <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                    Team
                  </h2>
                  <button
                    onClick={() => setIsTeamModalOpen(true)}
                    className="text-sm font-medium text-[#F58F7C] hover:underline flex items-center gap-1"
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
                    Add
                  </button>
                </div>

                <div className="flex flex-col gap-4 flex-1">
                  {teamMembers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[200px] text-center px-4">
                      <div className="h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-3">
                        <svg
                          className="h-6 w-6 text-zinc-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                      </div>
                      <p className="text-sm text-zinc-500">
                        Your team is empty. Add someone to get started.
                      </p>
                    </div>
                  ) : (
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: {
                          opacity: 1,
                          transition: { staggerChildren: 0.1 },
                        },
                      }}
                      className="flex flex-col gap-3"
                    >
                      {teamMembers.map((member) => (
                        <motion.div
                          key={member.id}
                          variants={{
                            hidden: { opacity: 0, x: -10 },
                            visible: { opacity: 1, x: 0 },
                          }}
                          className="flex items-center justify-between group cursor-pointer p-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-sm font-bold ${member.color}`}
                            >
                              {member.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-sm font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                                {member.name}
                              </p>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                {member.role}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => removeTeamMember(member.id)}
                            className="opacity-0 group-hover:opacity-100 p-2 text-zinc-400 hover:text-red-500 transition-all"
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
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </main>
      </div>

      {/* ADD TEAM MEMBER MODAL */}
      <AnimatePresence>
        {isTeamModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTeamModalOpen(false)}
              className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md rounded-2xl bg-[#FAF9F6] p-6 shadow-2xl dark:bg-[#2C2B30] border border-zinc-200 dark:border-zinc-800"
            >
              <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-4">
                Add Team Member
              </h2>
              <form onSubmit={handleAddMember} className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
                    Full Name
                  </label>
                  <input
                    autoFocus
                    required
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    placeholder="e.g. Abdullah"
                    className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1 block">
                    Role
                  </label>
                  <input
                    required
                    value={newMemberRole}
                    onChange={(e) => setNewMemberRole(e.target.value)}
                    placeholder="e.g. Frontend Developer"
                    className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                </div>
                <div className="flex justify-end gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => setIsTeamModalOpen(false)}
                    className="px-4 py-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#2C2B30] px-5 py-2 text-sm font-semibold text-white dark:bg-[#F58F7C] dark:text-[#2C2B30]"
                  >
                    Add Member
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
