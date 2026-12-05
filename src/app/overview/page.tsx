// src/app/overview/page.tsx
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
  AreaChart,
  Area,
} from "recharts";

export default function OverviewPage() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { projects, tasks, teamMembers } = useProjectStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  // --- PROCESS REAL DATA FOR CHARTS ---
  let totalTasks = 0;
  let completedTasks = 0;
  let inProgressTasks = 0;
  let todoTasks = 0;

  // 1. Data for the Bar Chart (Tasks per Project)
  const projectBarData = projects.map((project) => {
    const pTasks = tasks[project.id] || [];
    const completed = pTasks.filter((t) => t.status === "DONE").length;
    const pending = pTasks.length - completed;

    totalTasks += pTasks.length;
    completedTasks += completed;

    return {
      name:
        project.name.length > 12
          ? project.name.substring(0, 12) + "..."
          : project.name,
      Completed: completed,
      Pending: pending,
    };
  });

  // 2. Data for the Pie Chart (Status Distribution)
  Object.values(tasks).forEach((pTasks) => {
    pTasks.forEach((t) => {
      if (t.status === "DONE") completedTasks++;
      else if (t.status === "IN_PROGRESS") inProgressTasks++;
      else todoTasks++;
    });
  });

  const statusPieData = [
    { name: "Completed", value: completedTasks, color: "#10b981" }, // Emerald
    { name: "In Progress", value: inProgressTasks, color: "#3b82f6" }, // Blue
    { name: "To Do", value: todoTasks, color: "#F58F7C" }, // Coral
  ].filter((data) => data.value > 0); // Hide empty slices

  // Fallback if no data exists yet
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
            <div>
              <h1 className="text-2xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                Workspace Overview
              </h1>
              <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                Analytics and performance metrics across all your projects.
              </p>
            </div>

            {/* If no data, show empty state */}
            {!hasData ? (
              <div className="flex flex-col items-center justify-center h-[60vh] rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/20">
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
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-700 dark:text-zinc-300 mb-2">
                  No data to analyze yet
                </h2>
                <p className="text-sm text-zinc-500">
                  Create a project and add tasks to see your workspace
                  analytics.
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              >
                {/* 1. BAR CHART: Tasks per Project */}
                <div className="rounded-2xl border border-zinc-200 bg-white/60 p-6 shadow-sm backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/50 lg:col-span-2">
                  <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-6">
                    Task Distribution by Project
                  </h2>
                  <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={projectBarData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#52525b"
                          opacity={0.2}
                        />
                        <XAxis
                          dataKey="name"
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
                          cursor={{ fill: "rgba(245, 143, 124, 0.05)" }}
                          contentStyle={{
                            borderRadius: "12px",
                            border: "none",
                            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                            backgroundColor: "#FAF9F6",
                            color: "#2C2B30",
                            fontFamily: "Nunito Sans",
                          }}
                        />
                        <Bar
                          dataKey="Completed"
                          stackId="a"
                          fill="#10b981"
                          radius={[0, 0, 4, 4]}
                          barSize={40}
                        />
                        <Bar
                          dataKey="Pending"
                          stackId="a"
                          fill="#F58F7C"
                          radius={[4, 4, 0, 0]}
                          barSize={40}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* 2. PIE CHART: Task Status Breakdown */}
                <div className="rounded-2xl border border-zinc-200 bg-white/60 p-6 shadow-sm backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/50">
                  <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-6">
                    Status Breakdown
                  </h2>
                  <div className="h-[300px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusPieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={110}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {statusPieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            borderRadius: "8px",
                            border: "none",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                            backgroundColor: "#FAF9F6",
                            fontFamily: "Nunito Sans",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Center Text for Donut Chart */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                        {totalTasks}
                      </span>
                      <span className="text-xs text-zinc-500 font-[Nunito_Sans]">
                        Total Tasks
                      </span>
                    </div>
                  </div>

                  {/* Custom Legend */}
                  <div className="flex justify-center gap-6 mt-4">
                    {statusPieData.map((entry, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: entry.color }}
                        ></div>
                        <span className="text-xs font-[Nunito_Sans] text-zinc-600 dark:text-zinc-400 font-medium">
                          {entry.name} ({entry.value})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. AREA CHART: Task Completion Trend (Simulated) */}
                <div className="rounded-2xl border border-zinc-200 bg-white/60 p-6 shadow-sm backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/50">
                  <h2 className="text-lg font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mb-6">
                    Team Workload (Projects)
                  </h2>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={projectBarData}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient
                            id="colorCompleted"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="5%"
                              stopColor="#F58F7C"
                              stopOpacity={0.3}
                            />
                            <stop
                              offset="95%"
                              stopColor="#F58F7C"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="name"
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
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#52525b"
                          opacity={0.2}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: "8px",
                            border: "none",
                            backgroundColor: "#FAF9F6",
                            fontFamily: "Nunito Sans",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="Completed"
                          stroke="#F58F7C"
                          strokeWidth={3}
                          fillOpacity={1}
                          fill="url(#colorCompleted)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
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
