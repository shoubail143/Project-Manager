// src/app/team/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/page";
import { useProjectStore } from "@/store/useProjectStore";

export default function TeamPage() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { teamMembers, addTeamMember, removeTeamMember } = useProjectStore();

  // Modal State
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberRole, setNewMemberRole] = useState("");

  // Hydration fix
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim() || !newMemberRole.trim()) return;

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
      status: "online",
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
          <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-8">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-2xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                  Team Directory
                </h1>
                <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                  Manage your team members and their roles.
                </p>
              </div>
              <button
                onClick={() => setIsTeamModalOpen(true)}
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
                Add Member
              </button>
            </div>

            {/* Team Grid or Empty State */}
            {teamMembers.length === 0 ? (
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
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-2">
                  No team members yet
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 max-w-sm text-center">
                  Start building your dream team. Add members to assign them
                  tasks and track their progress.
                </p>
                <button
                  onClick={() => setIsTeamModalOpen(true)}
                  className="rounded-full bg-[#2C2B30] px-6 py-3 text-sm font-semibold font-[Nunito_Sans] text-white hover:bg-zinc-800 dark:bg-[#F58F7C] dark:text-[#2C2B30] transition-all"
                >
                  Add First Member
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
                }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {teamMembers.map((member) => (
                  <motion.div
                    key={member.id}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    className="group relative flex flex-col items-center justify-center rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-900/50"
                  >
                    {/* Delete Button (Hover) */}
                    <button
                      onClick={() => removeTeamMember(member.id)}
                      className="absolute top-4 right-4 p-2 text-zinc-400 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all rounded-full hover:bg-red-50 dark:hover:bg-red-500/10"
                      title="Remove Member"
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

                    {/* Avatar */}
                    <div
                      className={`relative flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold shadow-sm mb-4 ${member.color}`}
                    >
                      {member.name.charAt(0).toUpperCase()}
                      {/* Online Status Dot */}
                      <span
                        className={`absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-white dark:border-zinc-900 ${
                          member.status === "online"
                            ? "bg-emerald-500"
                            : member.status === "away"
                              ? "bg-amber-500"
                              : "bg-zinc-300"
                        }`}
                      ></span>
                    </div>

                    {/* Info */}
                    <h3 className="text-lg font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 text-center">
                      {member.name}
                    </h3>
                    <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400 text-center mt-1">
                      {member.role}
                    </p>

                    {/* Status Badge */}
                    <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-zinc-50 px-3 py-1 dark:bg-zinc-800/50">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          member.status === "online"
                            ? "bg-emerald-500 animate-pulse"
                            : member.status === "away"
                              ? "bg-amber-500"
                              : "bg-zinc-400"
                        }`}
                      ></span>
                      <span className="text-xs font-medium font-[Nunito_Sans] text-zinc-600 dark:text-zinc-400 capitalize">
                        {member.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </main>
      </div>

      {/* ADD TEAM MEMBER MODAL (Same as Dashboard) */}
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
