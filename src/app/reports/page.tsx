// src/app/reports/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/page";
import { useProjectStore } from "@/store/useProjectStore";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

export default function ReportsPage() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { projects, tasks, teamMembers } = useProjectStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  // --- 1. CALCULATE REAL DATA ---
  let totalTasks = 0;
  let completedTasks = 0;
  let highPriority = 0;
  let mediumPriority = 0;
  let lowPriority = 0;

  const projectProgressData = projects.map((project) => {
    const pTasks = tasks[project.id] || [];
    const completed = pTasks.filter((t) => t.status === "DONE").length;
    const progress =
      pTasks.length === 0 ? 0 : Math.round((completed / pTasks.length) * 100);

    totalTasks += pTasks.length;
    completedTasks += completed;

    pTasks.forEach((t) => {
      if (t.priority === "HIGH") highPriority++;
      else if (t.priority === "MEDIUM") mediumPriority++;
      else lowPriority++;
    });

    return {
      name:
        project.name.length > 10
          ? project.name.substring(0, 10) + "..."
          : project.name,
      Progress: progress,
      Tasks: pTasks.length,
    };
  });

  const overallCompletion =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  const priorityData = [
    { name: "High Priority", value: highPriority, color: "#ef4444" }, // Red
    { name: "Medium Priority", value: mediumPriority, color: "#F58F7C" }, // Coral
    { name: "Low Priority", value: lowPriority, color: "#10b981" }, // Emerald
  ].filter((d) => d.value > 0);

  // Mock Trend Data for visual purposes (since we don't have historical timestamps)
  const trendData = [
    { day: "Mon", tasks: Math.max(0, completedTasks - 4) },
    { day: "Tue", tasks: Math.max(0, completedTasks - 2) },
    { day: "Wed", tasks: Math.max(0, completedTasks - 3) },
    { day: "Thu", tasks: Math.max(0, completedTasks - 1) },
    { day: "Fri", tasks: completedTasks },
  ];

  const hasData = projects.length > 0;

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
                  Workspace Reports
                </h1>
                <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                  Deep dive into your team's performance and project health.
                </p>
              </div>
              <button className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold font-[Nunito_Sans] text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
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
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                Export PDF
              </button>
            </div>

            {!hasData ? (
              <div className="flex flex-col items-center justify-center py-32 rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/20">
                <svg
                  className="h-12 w-12 text-zinc-300 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-700 dark:text-zinc-300 mb-2">
                  Not enough data
                </h2>
                <p className="text-sm text-zinc-500">
                  Create projects and add tasks to generate meaningful reports.
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-6"
              >
                {/* 1. TOP SUMMARY CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                    <p className="text-sm font-medium text-zinc-500 font-[Nunito_Sans]">
                      Overall Completion
                    </p>
                    <div className="flex items-end gap-2 mt-2">
                      <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                        {overallCompletion}%
                      </h3>
                      <span className="text-xs font-semibold text-emerald-500 mb-1">
                        ↑ 12%
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                    <p className="text-sm font-medium text-zinc-500 font-[Nunito_Sans]">
                      Total Tasks
                    </p>
                    <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mt-2">
                      {totalTasks}
                    </h3>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                    <p className="text-sm font-medium text-zinc-500 font-[Nunito_Sans]">
                      Active Projects
                    </p>
                    <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mt-2">
                      {projects.length}
                    </h3>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                    <p className="text-sm font-medium text-zinc-500 font-[Nunito_Sans]">
                      Team Size
                    </p>
                    <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mt-2">
                      {teamMembers.length}
                    </h3>
                  </div>
                </div>

                {/* 2. CHARTS GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Progress per Project (Custom Bars) */}
                  <div className="lg:col-span-2 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                    <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-6">
                      Project Health
                    </h2>
                    <div className="flex flex-col gap-6">
                      {projectProgressData.map((proj, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300 font-[Nunito_Sans]">
                              {proj.name}
                            </span>
                            <span className="text-zinc-500 font-medium">
                              {proj.Progress}% ({proj.Tasks} tasks)
                            </span>
                          </div>
                          <div className="h-3 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${proj.Progress}%` }}
                              transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                              className={`h-full rounded-full ${proj.Progress === 100 ? "bg-emerald-500" : "bg-[#F58F7C]"}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Task Priority Breakdown (Custom Bars) */}
                  <div className="lg:col-span-1 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                        Task Priorities
                      </h2>
                      <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                        {totalTasks}
                      </span>
                    </div>

                    <div className="flex flex-col gap-6 flex-1 justify-center">
                      {priorityData.length === 0 ? (
                        <p className="text-sm text-zinc-500 text-center">
                          No tasks created yet.
                        </p>
                      ) : (
                        priorityData.map((d, i) => {
                          const percentage =
                            totalTasks === 0
                              ? 0
                              : Math.round((d.value / totalTasks) * 100);

                          return (
                            <div key={i} className="flex flex-col gap-2">
                              <div className="flex justify-between items-center text-sm font-[Nunito_Sans]">
                                <div className="flex items-center gap-2">
                                  <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ backgroundColor: d.color }}
                                  ></span>
                                  <span className="text-zinc-600 dark:text-zinc-400 font-medium">
                                    {d.name}
                                  </span>
                                </div>
                                <span className="font-bold text-zinc-900 dark:text-zinc-100">
                                  {d.value}
                                </span>
                              </div>

                              {/* Animated Progress Bar */}
                              <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percentage}%` }}
                                  transition={{
                                    duration: 1,
                                    delay: 0.2 + i * 0.1,
                                    ease: "easeOut",
                                  }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: d.color }}
                                />
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Task Completion Trend (Line Chart) */}
                  <div className="lg:col-span-3 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
                    <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-6">
                      Completion Trend (This Week)
                    </h2>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={trendData}
                          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                            stroke="#52525b"
                            opacity={0.2}
                          />
                          <XAxis
                            dataKey="day"
                            tick={{
                              fill: "#71717a",
                              fontSize: 12,
                              fontFamily: "Nunito Sans",
                            }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{
                              fill: "#71717a",
                              fontSize: 12,
                              fontFamily: "Nunito Sans",
                            }}
                            axisLine={false}
                            tickLine={false}
                            allowDecimals={false}
                          />
                          <Tooltip
                            contentStyle={{
                              borderRadius: "8px",
                              border: "none",
                              backgroundColor: "#FAF9F6",
                              fontFamily: "Nunito Sans",
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="tasks"
                            stroke="#F58F7C"
                            strokeWidth={4}
                            dot={{
                              r: 6,
                              fill: "#F58F7C",
                              strokeWidth: 2,
                              stroke: "#fff",
                            }}
                            activeDot={{ r: 8 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
