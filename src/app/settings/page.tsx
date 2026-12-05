// src/app/settings/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/page";
import { useProjectStore } from "@/store/useProjectStore";

const TABS = [
  {
    id: "profile",
    label: "Profile",
    icon: (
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
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
  },
  {
    id: "appearance",
    label: "Appearance",
    icon: (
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
          d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
        />
      </svg>
    ),
  },
  {
    id: "workspace",
    label: "Workspace",
    icon: (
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
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: (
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
          d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
        />
      </svg>
    ),
  },
  {
    id: "danger",
    label: "Danger Zone",
    icon: (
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
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
    ),
  },
];

export default function SettingsPage() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const { theme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] dark:bg-[#2C2B30] transition-colors duration-500">
      <Navbar />

      <div className="flex flex-1 pt-16">
        <Sidebar
          isExpanded={isSidebarExpanded}
          setIsExpanded={setIsSidebarExpanded}
        />

        <main
          className="flex-1 w-full transition-all duration-300 ease-in-out p-4 md:p-8"
          style={{ marginLeft: isSidebarExpanded ? "260px" : "80px" }}
        >
          <div className="max-w-[1200px] mx-auto w-full flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                Settings
              </h1>
              <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                Manage your account settings and set e-mail preferences.
              </p>
            </div>

            {/* Split Layout */}
            <div className="flex flex-col lg:flex-row gap-8">
              {/* LEFT SIDEBAR NAVIGATION */}
              <div className="w-full lg:w-64 shrink-0 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 custom-scrollbar">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold font-[Nunito_Sans] transition-all whitespace-nowrap lg:whitespace-normal ${
                      activeTab === tab.id
                        ? "bg-[#F58F7C]/10 text-[#F58F7C]"
                        : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50"
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* RIGHT CONTENT AREA */}
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50"
                  >
                    {/* 1. PROFILE TAB */}
                    {activeTab === "profile" && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                            Profile Information
                          </h2>
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Update your account's profile information and email
                            address.
                          </p>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="h-20 w-20 rounded-full bg-[#F58F7C] text-[#2C2B30] flex items-center justify-center text-2xl font-bold shadow-md">
                            A
                          </div>
                          <button className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 transition-colors">
                            Change Avatar
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2 block font-[Nunito_Sans]">
                              Full Name
                            </label>
                            <input
                              type="text"
                              defaultValue="Abdullah"
                              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2 block font-[Nunito_Sans]">
                              Email Address
                            </label>
                            <input
                              type="email"
                              defaultValue="abdullah@example.com"
                              className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2 block font-[Nunito_Sans]">
                            Bio
                          </label>
                          <textarea
                            rows={3}
                            placeholder="Write a short bio..."
                            className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white resize-none"
                          />
                        </div>

                        <div className="flex justify-end border-t border-zinc-100 dark:border-zinc-800 pt-6">
                          <button className="rounded-lg bg-[#2C2B30] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#F58F7C] dark:text-[#2C2B30] hover:opacity-90 transition-opacity">
                            Save Changes
                          </button>
                        </div>
                      </div>
                    )}

                    {/* 2. APPEARANCE TAB */}
                    {activeTab === "appearance" && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                            Appearance
                          </h2>
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Customize how Matrix looks on your device.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {/* Light Mode Card */}
                          <div
                            onClick={() => setTheme("light")}
                            className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center gap-3 transition-all ${theme === "light" ? "border-[#F58F7C] bg-[#F58F7C]/5" : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800"}`}
                          >
                            <div className="h-20 w-full rounded-md bg-[#FAF9F6] border border-zinc-200 flex flex-col gap-1 p-2">
                              <div className="h-2 w-1/2 bg-zinc-300 rounded"></div>
                              <div className="h-2 w-3/4 bg-zinc-200 rounded"></div>
                            </div>
                            <span className="text-sm font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                              Light
                            </span>
                          </div>

                          {/* Dark Mode Card */}
                          <div
                            onClick={() => setTheme("dark")}
                            className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center gap-3 transition-all ${theme === "dark" ? "border-[#F58F7C] bg-[#F58F7C]/5" : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800"}`}
                          >
                            <div className="h-20 w-full rounded-md bg-[#2C2B30] border border-zinc-700 flex flex-col gap-1 p-2">
                              <div className="h-2 w-1/2 bg-zinc-600 rounded"></div>
                              <div className="h-2 w-3/4 bg-zinc-700 rounded"></div>
                            </div>
                            <span className="text-sm font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                              Dark
                            </span>
                          </div>

                          {/* System Mode Card */}
                          <div
                            onClick={() => setTheme("system")}
                            className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center gap-3 transition-all ${theme === "system" ? "border-[#F58F7C] bg-[#F58F7C]/5" : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800"}`}
                          >
                            <div className="h-20 w-full rounded-md bg-gradient-to-r from-[#FAF9F6] to-[#2C2B30] border border-zinc-300 flex flex-col gap-1 p-2">
                              <div className="h-2 w-1/2 bg-zinc-400 rounded"></div>
                              <div className="h-2 w-3/4 bg-zinc-500 rounded"></div>
                            </div>
                            <span className="text-sm font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                              System
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 3. WORKSPACE TAB */}
                    {activeTab === "workspace" && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                            Workspace Settings
                          </h2>
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Manage your team's workspace details and URL.
                          </p>
                        </div>

                        <div>
                          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2 block font-[Nunito_Sans]">
                            Workspace Name
                          </label>
                          <input
                            type="text"
                            defaultValue="Matrix HQ"
                            className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2 block font-[Nunito_Sans]">
                            Workspace URL
                          </label>
                          <div className="flex rounded-lg border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-800 overflow-hidden">
                            <span className="bg-zinc-50 dark:bg-zinc-900 px-4 py-2.5 text-sm text-zinc-500 border-r border-zinc-300 dark:border-zinc-700 flex items-center">
                              matrix.app/
                            </span>
                            <input
                              type="text"
                              defaultValue="hq"
                              className="w-full px-4 py-2.5 outline-none dark:bg-zinc-800 dark:text-white"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end border-t border-zinc-100 dark:border-zinc-800 pt-6">
                          <button className="rounded-lg bg-[#2C2B30] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#F58F7C] dark:text-[#2C2B30] hover:opacity-90 transition-opacity">
                            Update Workspace
                          </button>
                        </div>
                      </div>
                    )}

                    {/* 4. NOTIFICATIONS TAB */}
                    {activeTab === "notifications" && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                            Notifications
                          </h2>
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Choose what updates you want to receive.
                          </p>
                        </div>

                        <div className="flex flex-col gap-4">
                          {[
                            {
                              title: "Task Assignments",
                              desc: "Get notified when a task is assigned to you.",
                            },
                            {
                              title: "Project Updates",
                              desc: "Receive alerts when a project you follow is updated.",
                            },
                            {
                              title: "Weekly Summary",
                              desc: "Get a weekly email summarizing your team's progress.",
                            },
                          ].map((item, i) => (
                            <div
                              key={i}
                              className="flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800"
                            >
                              <div>
                                <p className="font-semibold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                                  {item.title}
                                </p>
                                <p className="text-xs text-zinc-500 mt-1">
                                  {item.desc}
                                </p>
                              </div>
                              {/* Custom Toggle Switch */}
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  className="sr-only peer"
                                  defaultChecked
                                />
                                <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:after:border-zinc-600 peer-checked:bg-[#F58F7C]"></div>
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 5. DANGER ZONE TAB */}
                    {activeTab === "danger" && (
                      <div className="flex flex-col gap-6">
                        <div>
                          <h2 className="text-lg font-bold font-[Nunito_Sans] text-red-600 dark:text-red-400">
                            Danger Zone
                          </h2>
                          <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            Permanently delete your workspace and all of its
                            data.
                          </p>
                        </div>

                        <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-500/10">
                          <h3 className="text-sm font-bold text-red-800 dark:text-red-400 font-[Nunito_Sans]">
                            Delete Workspace
                          </h3>
                          <p className="text-sm text-red-600 dark:text-red-300 mt-1 mb-4">
                            Once you delete a workspace, there is no going back.
                            Please be certain.
                          </p>
                          <button className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors">
                            Delete Workspace
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
