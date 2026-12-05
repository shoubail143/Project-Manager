"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { UserButton, Show, SignInButton, SignUpButton } from "@clerk/nextjs";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Check the current theme on mount so the toggle icon is correct
  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setIsDarkMode(true);
    }
  }, []);

  // Toggle Theme Function
  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) console.log("Searching for:", searchQuery);
  };

  return (
    <nav className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-zinc-200 bg-[#FAF9F6]/80 px-4 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800 dark:bg-[#2C2B30]/80 md:px-6">
      {/* --- LEFT SIDE: LOGO --- */}
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <span className="text-xl font-[Nunito_Sans]-bold tracking-widest text-[#F58F7C]">
            MATRIX
          </span>
        </Link>
      </div>

      {/* --- MIDDLE: SEARCH BAR (Only shows when logged in) --- */}
      <div className="hidden flex-1 items-center justify-center px-8 md:flex">
        <Show when="signed-in">
          <form
            onSubmit={handleSearch}
            className="group relative flex w-full max-w-[280px] items-center transition-all duration-500 ease-in-out hover:max-w-[400px] focus-within:max-w-[400px]"
          >
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg
                className="h-4 w-4 text-zinc-400 transition-colors group-focus-within:text-[#F58F7C]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-zinc-200 bg-zinc-100/50 py-2 pl-10 pr-4 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-500 focus:border-[#F58F7C] focus:bg-white focus:ring-4 focus:ring-[#F58F7C]/10 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:placeholder:text-zinc-400 dark:focus:border-[#F58F7C] dark:focus:bg-zinc-900 dark:focus:ring-[#F58F7C]/20"
            />
          </form>
        </Show>
      </div>

      {/* --- RIGHT SIDE: Toggles, Auth & Profile --- */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="rounded-full p-2 text-zinc-600 transition-colors hover:bg-zinc-200/50 dark:text-zinc-400 dark:hover:bg-zinc-800"
          aria-label="Toggle Theme"
        >
          {isDarkMode ? (
            /* Sun Icon */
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
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
          ) : (
            /* Moon Icon */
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
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          )}
        </button>

        {/* Divider */}
        <div className="hidden h-6 w-px bg-zinc-200 dark:bg-zinc-800 sm:block"></div>

        {/* Signed Out: Login & Sign Up Buttons */}
        <Show when="signed-out">
          <div className="flex items-center gap-2 sm:gap-3">
            <SignInButton mode="modal">
              <button className="text-sm font-[Nunito_Sans]-semibold text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
                Log In
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="rounded-full bg-[#F58F7C] px-5 py-2 text-sm font-[Nunito_Sans]-semibold text-[#2C2B30] shadow-sm transition-all hover:scale-105 hover:bg-[#F2C4CE] active:scale-95">
                Sign Up
              </button>
            </SignUpButton>
          </div>
        </Show>

        {/* Signed In: Notifications & User Profile */}
        <Show when="signed-in">
          <div className="flex items-center gap-3">
            {/* Bell Icon */}
            <button className="group relative rounded-full p-2 text-zinc-500 transition-all hover:bg-zinc-200/50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white">
              <svg
                className="h-5 w-5 transition-transform group-hover:-rotate-12"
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
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F58F7C] opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-[#FAF9F6] bg-[#F58F7C] dark:border-[#2C2B30]"></span>
              </span>
            </button>

            {/* Clerk User Button */}
            <UserButton
              appearance={{
                elements: {
                  avatarBox:
                    "h-9 w-9 border-2 border-transparent hover:border-[#F58F7C] transition-all duration-300",
                },
              }}
            />
          </div>
        </Show>
      </div>
    </nav>
  );
};

export default Navbar;
