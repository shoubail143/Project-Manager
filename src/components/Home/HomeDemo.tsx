"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { SignUpButton } from "@clerk/nextjs";
import Sidebar from "../Sidebar/Sidebar";
import { format, addDays } from "date-fns";
import Image from "next/image";
import Link from "next/dist/client/link";

// --- MOCK DATA ---
const statsData = [
  {
    title: "Active Projects",
    value: "12",
    trend: "+2 vs. last week",
    color: "emerald",
    icon: (
      <svg
        className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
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
    ),
  },
  {
    title: "Open Tasks",
    value: "28",
    trend: "-5 vs. last week",
    color: "coral",
    icon: (
      <svg
        className="h-5 w-5 text-[#F58F7C]"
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
    ),
  },
  {
    title: "Team Capacity",
    value: "87%",
    trend: "+6% vs. last week",
    color: "purple",
    icon: (
      <svg
        className="h-5 w-5 text-purple-600 dark:text-purple-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
  },
  {
    title: "Completed This Week",
    value: "18",
    trend: "+4 vs. last week",
    color: "amber",
    icon: (
      <svg
        className="h-5 w-5 text-amber-600 dark:text-amber-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

const progressData = [
  {
    name: "Talent Acquisition",
    progress: 78,
    color: "bg-emerald-400 dark:bg-emerald-500",
  },
  {
    name: "Client Onboarding",
    progress: 60,
    color: "bg-[#F58F7C] dark:bg-[#F58F7C]",
  },
  {
    name: "Candidate Pipeline",
    progress: 42,
    color: "bg-amber-400 dark:bg-amber-500",
  },
  {
    name: "Internal Hiring",
    progress: 91,
    color: "bg-[#F2C4CE] dark:bg-purple-400",
  },
  {
    name: "Employer Branding",
    progress: 56,
    color: "bg-blue-400 dark:bg-blue-500",
  },
  {
    name: "Marketing Outreach",
    progress: 65,
    color: "bg-indigo-400 dark:bg-indigo-500",
  },
  {
    name: "Product Development",
    progress: 32,
    color: "bg-teal-400 dark:bg-teal-500",
  },
  {
    name: "Sales Enablement",
    progress: 89,
    color: "bg-pink-400 dark:bg-pink-500",
  },
  {
    name: "Customer Success",
    progress: 100,
    color: "bg-emerald-500 dark:bg-emerald-600",
  },
  {
    name: "Q3 Financial Audit",
    progress: 15,
    color: "bg-zinc-400 dark:bg-zinc-500",
  },
];

const teamData = [
  {
    name: "Abdullah",
    role: "Full Stack Developer",
    image: "/Abdullah.jpeg",
    status: "online",
  },
  {
    name: "Shoubail",
    role: "Full Stack Developer",
    image: "/Shoubail.jpeg",
    status: "away",
  },
  {
    name: "Sabeel",
    role: "UI/UX/Figmas Designer",
    image: "/Sabeel.jpeg",
    status: "online",
  },
  {
    name: "Haris",
    role: "Frontend Developer",
    image: "/Haris.webp",
    status: "offline",
  },
];

const today = new Date();

const deadlinesData = [
  {
    date: today,
    title: "Client interview - Acme Corp",
    time: "Today • 10:00 AM",
    dotColor: "bg-[#F58F7C]",
  },
  {
    date: addDays(today, 1),
    title: "Submit candidate shortlist",
    time: "Tomorrow • 2:00 PM",
    dotColor: "bg-emerald-500",
  },
  {
    date: addDays(today, 3),
    title: "Weekly team meeting",
    time: "Wed • 11:00 AM",
    dotColor: "bg-amber-500",
  },
  {
    date: addDays(today, 6),
    title: "Offer follow up",
    time: "Next Week • 3:00 PM",
    dotColor: "bg-blue-400",
  },
];

// Data for Recent Activity
const activityData = [
  // --- PAST ---
  {
    name: "Abdullah",
    image: "/Abdullah.jpeg",
    action: "Completed task: Database Schema",
    time: "2 days ago",
    type: "past",
  },
  {
    name: "Abdullah",
    image: "/Abdullah.jpeg",
    action: "Updated Project Matrix Alpha timeline",
    time: "Yesterday",
    type: "past",
  },

  // --- PRESENT / RECENT ---
  {
    name: "Shoubail",
    image: "/Shoubail.jpeg",
    action: "Merged PR #42: Authentication Flow",
    time: "5 hours ago",
    type: "present",
  },
  {
    name: "Haris",
    image: "/Haris.webp",
    action: "Reported a bug in Kanban drag-and-drop",
    time: "10 mins ago",
    type: "present",
  },
  {
    name: "Shoubail",
    image: "/Shoubail.jpeg",
    action: "Started working on API endpoints",
    time: "Just now",
    type: "present",
  },

  // --- FUTURE ---
  {
    name: "Shoubail",
    image: "/Shoubail.jpeg",
    action: "Scheduled deployment to staging",
    time: "In 2 hours",
    type: "future",
  },
  {
    name: "Abdullah",
    image: "/Abdullah.jpeg",
    action: "Team sync meeting",
    time: "Tomorrow at 10:00 AM",
    type: "future",
  },
  {
    name: "Abdullah",
    image: "/Abdullah.jpeg",
    action: "Project deadline: Q3 Financial Audit",
    time: "In 3 days",
    type: "future",
  },
];

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface HomeDemoProps {
  onExitDemo: () => void;
}

export default function HomeDemo({ onExitDemo }: HomeDemoProps) {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isProgressModalOpen, setIsProgressModalOpen] = useState(false);
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);

  useEffect(() => {
    // 1. Check if EITHER modal is open using the OR operator (||)
    if (isProgressModalOpen || isActivityModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
    // 2. Add BOTH states to the dependency array so React watches them both
  }, [isProgressModalOpen, isActivityModalOpen]);

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] dark:bg-[#2C2B30] transition-colors duration-500">
      <Sidebar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
      />

      <main
        className="flex-1 w-full flex flex-col relative overflow-hidden transition-all duration-300 ease-in-out"
        style={{ marginLeft: isSidebarExpanded ? "260px" : "80px" }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="p-6 md:p-8 flex-1 flex flex-col gap-6 max-w-[1600px] mx-auto w-full"
        >
          {/* --- SIMPLE HIGHLIGHTED PARAGRAPH --- */}
          <div className="inline-flex items-center gap-2 rounded-lg border border-[#F58F7C]/30 bg-[#F58F7C]/10 px-3 py-1.5 w-fit">
            {/* Tiny static sparkle icon */}
            <svg
              className="h-3.5 w-3.5 text-[#F58F7C]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-1.25-2.75L15 5l2.75-1.25L19 1l1.25 2.75L23 5l-2.75 1.25L19 9zm-6 12l-1.5-3.5L8 16l3.5-1.5L13 11l1.5 3.5L18 16l-3.5 1.5L13 21zm-6-7l-1-2.5L3 10l2.5-1L6 6.5l1 2.5L10 10l-2.5 1L6 14z" />
            </svg>
            <p className="font-[Nunito_Sans]-extrabold text-[#F58F7C]">
              It is just a Demo Mode Sign up for better experiences!
            </p>
          </div>
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-[Nunito_Sans]-bold text-zinc-900 dark:text-zinc-100 font-[Nunito_Sans]">
                Dashboard
              </h1>
              <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                Welcome back. Here's what's happening today.
              </p>
            </div>
            <Link
              href="/projects"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#2C2B30] px-5 py-2.5 text-sm font-[Nunito_Sans] font-semibold text-white shadow-md transition-all hover:bg-zinc-800 active:scale-95 dark:bg-[#F58F7C] dark:text-[#2C2B30] dark:hover:bg-[#F2C4CE]"
            >
              {/* Added shrink-0 so the icon never gets squished on small screens */}
              <svg
                className="h-4 w-4 shrink-0"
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
              <span className="whitespace-nowrap">View Project</span>
            </Link>
          </div>

          {/* 1. TOP STATS ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statsData.map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className={`rounded-2xl border p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md bg-white dark:bg-zinc-900/50 ${
                  stat.color === "emerald"
                    ? "border-emerald-100 dark:border-emerald-900/50"
                    : stat.color === "coral"
                      ? "border-[#F58F7C]/20 dark:border-[#F58F7C]/20"
                      : stat.color === "purple"
                        ? "border-purple-100 dark:border-purple-900/50"
                        : "border-amber-100 dark:border-amber-900/50"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-2 rounded-xl ${
                      stat.color === "emerald"
                        ? "bg-emerald-50 dark:bg-emerald-500/10"
                        : stat.color === "coral"
                          ? "bg-[#F58F7C]/10"
                          : stat.color === "purple"
                            ? "bg-purple-50 dark:bg-purple-500/10"
                            : "bg-amber-50 dark:bg-amber-500/10"
                    }`}
                  >
                    {stat.icon}
                  </div>
                </div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 font-[Nunito_Sans]">
                  {stat.title}
                </p>
                <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">
                  {stat.value}
                </h3>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2 flex items-center gap-1">
                  {stat.trend.includes("+") ? (
                    <span className="text-emerald-500 font-medium">↑</span>
                  ) : (
                    <span className="text-[#F58F7C] font-medium">↓</span>
                  )}
                  {stat.trend}
                </p>
              </motion.div>
            ))}
          </div>
          {/* 2. MIDDLE ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
            {/* Project Progress (Spans 2 cols) */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 h-full flex flex-col"
            >
              <div className="flex items-center justify-between mb-6 shrink-0">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 font-[Nunito_Sans] flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-zinc-400"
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
                  Project Progress
                </h2>
                <button
                  onClick={() => setIsProgressModalOpen(true)}
                  className="text-sm font-[Nunito_Sans] font-medium text-[#F58F7C] hover:underline transition-colors"
                >
                  View all →
                </button>
              </div>

              <div className="flex flex-col gap-5 flex-1">
                {/* 👇 ONLY SHOW FIRST 5 ITEMS HERE 👇 */}
                {progressData.slice(0, 5).map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300 font-[Nunito_Sans]">
                        {item.name}
                      </span>
                      <span className="text-zinc-500 dark:text-zinc-400 font-semibold">
                        {item.progress}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                        transition={{
                          duration: 1,
                          delay: 0.2 + i * 0.1,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            {/* Team Members List with Animations */}
            <motion.div
              // We use variants to stagger the appearance of each member
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
              }}
              className="flex flex-col gap-2 flex-1"
            >
              {teamData.map((member, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 24,
                      },
                    },
                  }}
                  // Added hover effects: background color, slight lift, and rounded corners
                  className="flex items-center justify-between group cursor-pointer p-2 rounded-xl transition-all duration-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:shadow-sm"
                >
                  {/* Left Side: Avatar and Name */}
                  <div className="flex items-center gap-3">
                    {/* The Round Image Wrapper */}
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-transparent shadow-sm group-hover:border-[#F58F7C] transition-colors duration-300">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Name and Role */}
                    <div>
                      <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 font-[Nunito_Sans] group-hover:text-[#F58F7C] transition-colors duration-300">
                        {member.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Right Side: Status Indicator */}
                  <div className="flex items-center gap-2 pr-2">
                    <div className="relative flex h-2.5 w-2.5">
                      {/* If online, add a subtle ping animation */}
                      {member.status === "online" && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                      )}
                      <span
                        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                          member.status === "online"
                            ? "bg-emerald-500"
                            : member.status === "away"
                              ? "bg-amber-500"
                              : "bg-zinc-300 dark:bg-zinc-600"
                        }`}
                      ></span>
                    </div>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 capitalize">
                      {member.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          {/* Upcoming Deadlines */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-col h-full"
          >
            <div className="flex items-center justify-between mb-6 shrink-0">
              <h2 className="text-lg font-[Nunito_Sans] font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Upcoming Deadlines
              </h2>
              <button className="text-sm font-[Nunito_Sans] font-medium text-[#F58F7C] transition-colors hover:text-[#F2C4CE] hover:underline">
                View all →
              </button>
            </div>

            {/* List Container with Vertical Line */}
            <div className="flex flex-col gap-1 relative flex-1">
              {/* The vertical connecting line (hidden on mobile if too tight, but looks great) */}
              <div className="absolute left-[27px] top-6 bottom-6 w-[2px] bg-zinc-100 dark:bg-zinc-800/50 z-0"></div>

              {deadlinesData.slice(0, 4).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex gap-4 group relative z-10"
                >
                  {/* Date Block */}
                  <div className="flex flex-col items-center justify-center h-[56px] w-[56px] shrink-0 rounded-2xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800 shadow-sm transition-all duration-300 group-hover:border-[#F58F7C] group-hover:shadow-md group-hover:-translate-y-0.5">
                    <span className="text-[10px] font-[Nunito_Sans] font-bold text-zinc-400 uppercase tracking-widest">
                      {format(item.date, "MMM")}
                    </span>
                    <span className="text-xl font-[Nunito_Sans] font-extrabold text-zinc-800 dark:text-zinc-200">
                      {format(item.date, "dd")}
                    </span>
                  </div>

                  {/* Event Info */}
                  <div className="flex flex-col justify-center flex-1 border-b border-zinc-100 dark:border-zinc-800/50 pb-4 pt-2 group-last:border-0 group-hover:border-[#F58F7C]/30 transition-colors">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${item.dotColor} shadow-sm`}
                      ></span>
                      <p className="text-sm font-[Nunito_Sans] font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-[#F58F7C] transition-colors">
                        {item.title}
                      </p>
                    </div>
                    <p className="text-xs font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400 mt-1 pl-4">
                      {item.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            variants={itemVariants}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-col h-full"
          >
            <div className="flex items-center justify-between mb-6 shrink-0">
              <h2 className="text-lg font-[Nunito_Sans] font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Recent Activity
              </h2>
              <button
                onClick={() => setIsActivityModalOpen(true)}
                className="text-sm font-[Nunito_Sans] font-medium text-[#F58F7C] hover:underline transition-colors"
              >
                View all →
              </button>
            </div>

            {/* Timeline Container */}
            <div className="flex flex-col gap-4 relative flex-1">
              {/* The vertical connecting line */}
              <div className="absolute left-[19px] top-6 bottom-6 w-[2px] bg-zinc-100 dark:bg-zinc-800/50 z-0"></div>

              {activityData.slice(0, 4).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="relative flex items-start gap-4 group z-10"
                >
                  {/* Avatar with Image */}
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white dark:border-zinc-800 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-[#F58F7C]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Activity Content */}
                  <div className="flex flex-col pt-1 pb-2 flex-1 border-b border-zinc-100 dark:border-zinc-800/50 group-last:border-0">
                    <p className="text-sm font-[Nunito_Sans] text-zinc-800 dark:text-zinc-200 leading-snug">
                      <span className="font-bold text-zinc-900 dark:text-white group-hover:text-[#F58F7C] transition-colors">
                        {item.name}
                      </span>{" "}
                      {item.action}
                    </p>

                    {/* Time Indicator - colored based on past/present/future */}
                    <p
                      className={`text-xs mt-1.5 font-[Nunito_Sans] font-medium ${
                        item.type === "future"
                          ? "text-blue-500 dark:text-blue-400"
                          : item.type === "present"
                            ? "text-emerald-500 dark:text-emerald-400"
                            : "text-zinc-400 dark:text-zinc-500"
                      }`}
                    >
                      {item.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>
      {/* --- PROJECT PROGRESS MODAL --- */}
      <AnimatePresence>
        {isProgressModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProgressModalOpen(false)}
              className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              // Notice max-h-[85vh], flex-col, and overflow-hidden. This is the magic combo.
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAF9F6] shadow-2xl dark:border-zinc-800 dark:bg-[#2C2B30] flex flex-col max-h-[85vh]"
            >
              {/* Header (Fixed) */}
              <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800 shrink-0">
                <div>
                  <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                    All Project Progress
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Detailed overview of all active teams.
                  </p>
                </div>
                <button
                  onClick={() => setIsProgressModalOpen(false)}
                  className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <svg
                    className="h-5 w-5"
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

              {/* Body (Scrollable) */}
              {/* flex-1 and overflow-y-auto makes ONLY this part scroll */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
                {/* 👇 SHOW ALL ITEMS HERE 👇 */}
                {progressData.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-zinc-700 dark:text-zinc-300 font-[Nunito_Sans]">
                        {item.name}
                      </span>
                      <span className="text-zinc-500 dark:text-zinc-400 font-semibold">
                        {item.progress}%
                      </span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                        transition={{
                          duration: 1,
                          delay: 0.1 + i * 0.05,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer (Fixed) */}
              <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-800 flex justify-end shrink-0">
                <button
                  onClick={() => setIsProgressModalOpen(false)}
                  className="rounded-lg bg-[#2C2B30] px-5 py-2 text-sm font-semibold text-white shadow-md hover:bg-zinc-800 dark:bg-[#F58F7C] dark:text-[#2C2B30] dark:hover:bg-[#F2C4CE] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* --- RECENT ACTIVITY MODAL --- */}
      <AnimatePresence>
        {isActivityModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsActivityModalOpen(false)}
              className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAF9F6] shadow-2xl dark:border-zinc-800 dark:bg-[#2C2B30] flex flex-col max-h-[85vh]"
            >
              {/* Header (Fixed) */}
              <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800 shrink-0">
                <div>
                  <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                    All Recent Activity
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Complete history of team updates.
                  </p>
                </div>
                <button
                  onClick={() => setIsActivityModalOpen(false)}
                  className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <svg
                    className="h-5 w-5"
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

              {/* Body (Scrollable) */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 custom-scrollbar relative">
                {/* Vertical Line inside modal */}
                <div className="absolute left-[43px] top-8 bottom-8 w-[2px] bg-zinc-100 dark:bg-zinc-800/50 z-0"></div>

                {/* 👇 Show ALL items here 👇 */}
                {activityData.map((item, i) => (
                  <div
                    key={i}
                    className="relative flex items-start gap-4 group z-10 p-2"
                  >
                    {/* Avatar */}
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-white dark:border-zinc-800 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-[#F58F7C]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col pt-1 pb-2 flex-1 border-b border-zinc-100 dark:border-zinc-800/50 group-last:border-0">
                      <p className="text-sm font-[Nunito_Sans] text-zinc-800 dark:text-zinc-200 leading-snug">
                        <span className="font-bold text-zinc-900 dark:text-white group-hover:text-[#F58F7C] transition-colors">
                          {item.name}
                        </span>{" "}
                        {item.action}
                      </p>

                      <p
                        className={`text-xs mt-1.5 font-[Nunito_Sans] font-medium ${
                          item.type === "future"
                            ? "text-blue-500 dark:text-blue-400"
                            : item.type === "present"
                              ? "text-emerald-500 dark:text-emerald-400"
                              : "text-zinc-400 dark:text-zinc-500"
                        }`}
                      >
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer (Fixed) */}
              <div className="border-t border-zinc-200 px-6 py-4 dark:border-zinc-800 flex justify-end shrink-0">
                <button
                  onClick={() => setIsActivityModalOpen(false)}
                  className="rounded-lg bg-[#2C2B30] px-5 py-2 text-sm font-semibold text-white shadow-md hover:bg-zinc-800 dark:bg-[#F58F7C] dark:text-[#2C2B30] dark:hover:bg-[#F2C4CE] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
