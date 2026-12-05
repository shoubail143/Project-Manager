// src/app/calendar/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/Sidebar/Sidebar";
import Navbar from "@/components/Navbar/page";
import { useProjectStore } from "@/store/useProjectStore";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  parseISO,
} from "date-fns";

export default function CalendarPage() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const { reminders, addReminder, removeReminder } = useProjectStore();

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [newReminder, setNewReminder] = useState("");

  // Hydration fix
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  // --- CALENDAR LOGIC ---
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const rows = [];
  let days = [];
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, "d");
      const dateKey = format(day, "yyyy-MM-dd");
      const cloneDay = day;
      const hasReminders = reminders[dateKey] && reminders[dateKey].length > 0;
      const isSelected = isSameDay(day, selectedDate);
      const isCurrentMonth = isSameMonth(day, monthStart);
      const isToday = isSameDay(day, new Date());

      days.push(
        <div
          key={day.toString()}
          onClick={() => setSelectedDate(cloneDay)}
          className={`relative flex flex-col items-center justify-center h-14 sm:h-20 lg:h-24 rounded-xl cursor-pointer transition-all duration-200 border-2 ${
            !isCurrentMonth
              ? "text-zinc-300 dark:text-zinc-700 border-transparent"
              : isSelected
                ? "border-[#F58F7C] bg-[#F58F7C]/5 text-[#2C2B30] dark:text-white"
                : "border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-700 dark:text-zinc-300"
          }`}
        >
          <span
            className={`text-sm font-[Nunito_Sans] font-semibold ${
              isToday && !isSelected
                ? "bg-[#2C2B30] text-white dark:bg-white dark:text-[#2C2B30] h-7 w-7 flex items-center justify-center rounded-full"
                : ""
            }`}
          >
            {formattedDate}
          </span>

          {/* Reminder Indicator Dot */}
          {hasReminders && (
            <div className="absolute bottom-2 sm:bottom-3 flex gap-1">
              <span
                className={`h-1.5 w-1.5 rounded-full ${isSelected ? "bg-[#F58F7C]" : "bg-blue-400"}`}
              ></span>
            </div>
          )}
        </div>,
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="grid grid-cols-7 gap-1 sm:gap-2" key={day.toString()}>
        {days}
      </div>,
    );
    days = [];
  }

  const selectedDateKey = format(selectedDate, "yyyy-MM-dd");
  const currentReminders = reminders[selectedDateKey] || [];

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminder.trim()) return;
    addReminder(selectedDateKey, newReminder);
    setNewReminder("");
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
          className="flex-1 w-full transition-all duration-300 ease-in-out p-4 md:p-8"
          style={{ marginLeft: isSidebarExpanded ? "260px" : "80px" }}
        >
          <div className="max-w-[1400px] mx-auto w-full flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                Calendar & Reminders
              </h1>
              <p className="text-sm font-[Nunito_Sans] text-zinc-500 dark:text-zinc-400">
                Manage your schedule and personal to-dos.
              </p>
            </div>

            {/* Main Layout: Calendar on left, Reminders on right */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* CALENDAR GRID */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="xl:col-span-2 rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                {/* Header Controls */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100">
                    {format(currentDate, "MMMM yyyy")}
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={prevMonth}
                      className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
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
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => setCurrentDate(new Date())}
                      className="px-4 py-2 rounded-full text-sm font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      Today
                    </button>
                    <button
                      onClick={nextMonth}
                      className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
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
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Days of Week Headers */}
                <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (dayName) => (
                      <div
                        key={dayName}
                        className="text-center text-xs font-bold font-[Nunito_Sans] text-zinc-400 py-2"
                      >
                        {dayName}
                      </div>
                    ),
                  )}
                </div>

                {/* Calendar Grid */}
                <div className="flex flex-col gap-1 sm:gap-2">{rows}</div>
              </motion.div>

              {/* REMINDERS PANEL */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="xl:col-span-1 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-col h-[600px]"
              >
                <div className="mb-6 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                  <h3 className="text-sm font-bold font-[Nunito_Sans] text-[#F58F7C] uppercase tracking-wider">
                    Selected Date
                  </h3>
                  <p className="text-2xl font-bold font-[Nunito_Sans] text-zinc-900 dark:text-zinc-100 mt-1">
                    {format(selectedDate, "EEEE, MMM d")}
                  </p>
                </div>

                {/* Add Reminder Form */}
                <form onSubmit={handleAddReminder} className="flex gap-2 mb-6">
                  <input
                    type="text"
                    value={newReminder}
                    onChange={(e) => setNewReminder(e.target.value)}
                    placeholder="Add a reminder..."
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#F58F7C] dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#2C2B30] px-4 py-2 text-sm font-semibold text-white dark:bg-[#F58F7C] dark:text-[#2C2B30] hover:opacity-90"
                  >
                    Add
                  </button>
                </form>

                {/* Reminders List */}
                <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-3 pr-2">
                  <AnimatePresence>
                    {currentReminders.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-zinc-400">
                        <svg
                          className="h-10 w-10 mb-2 opacity-50"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                          />
                        </svg>
                        <p className="text-sm">No reminders for this day.</p>
                      </div>
                    ) : (
                      currentReminders.map((reminder, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="group flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30"
                        >
                          <p className="text-sm font-[Nunito_Sans] text-zinc-800 dark:text-zinc-200">
                            {reminder}
                          </p>
                          <button
                            onClick={() =>
                              removeReminder(selectedDateKey, index)
                            }
                            className="text-zinc-400 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"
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
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
