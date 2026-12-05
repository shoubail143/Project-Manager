"use client";
import React, { useState, useEffect } from "react";
import { SignUpButton } from "@clerk/nextjs";
import { motion, Variants } from "framer-motion";
import { useRouter } from "next/navigation";

interface HomeLandProps {
  onTryDemo: () => void;
}
const HomeLand = ({ onTryDemo }: HomeLandProps) => {
  const router = useRouter();
  const words = ["PMX.", "PRJM.", "PMXO.", "PJCT."];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  // 3. The typing logic
  useEffect(() => {
    const handleType = () => {
      const fullWord = words[currentWordIndex];

      if (isDeleting) {
        // Deleting text
        setCurrentText(fullWord.substring(0, currentText.length - 1));
      } else {
        // Typing text
        setCurrentText(fullWord.substring(0, currentText.length + 1));
      }

      // Logic to switch between typing and deleting
      if (!isDeleting && currentText === fullWord) {
        // Word is fully typed, pause for 1.5 seconds before deleting
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && currentText === "") {
        // Word is fully deleted, move to the next word
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    };

    // Speed settings (slower when typing, faster when deleting)
    const speed = isDeleting ? 75 : 200;
    const timer = setTimeout(handleType, speed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden bg-[#F8F8F8] px-6 py-12 transition-colors duration-500 dark:bg-[#2C2B30] lg:flex-row lg:px-20 lg:py-0">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] pointer-events-none"></div>

      {/* --- LEFT SIDE: Abstract Geometric Art --- */}
      <div className="relative z-10 flex w-full flex-1 items-center justify-center lg:w-1/2 perspective-1000 mb-16 lg:mb-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative h-[350px] w-[350px] sm:h-[450px] sm:w-[450px]"
        >
          {/* Main Dark Box */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute right-0 bottom-0 h-[280px] w-[280px] rounded-3xl bg-[#2C2B30] shadow-2xl dark:bg-[#4F4F51] border border-white/5"
          >
            <div className="absolute top-0 right-0 h-full w-full overflow-hidden rounded-3xl">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full border-[1px] border-[#F58F7C]/30"></div>
              <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full border-[1px] border-[#F58F7C]/20"></div>
            </div>
          </motion.div>

          {/* Coral Box */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute left-0 top-10 h-[180px] w-[180px] rounded-2xl bg-gradient-to-br from-[#F58F7C] to-[#F2C4CE] shadow-xl shadow-[#F58F7C]/20"
          >
            <div className="absolute top-4 left-4 h-2 w-2 rounded-full bg-white/50"></div>
            <div className="absolute bottom-4 right-4 h-8 w-8 rounded-full border-2 border-white/30"></div>
          </motion.div>

          {/* Small Gray Box */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{
              repeat: Infinity,
              duration: 7,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute left-16 bottom-10 h-[100px] w-[100px] rounded-xl bg-[#D6D6D6] dark:bg-[#2C2B30] shadow-lg"
          />
        </motion.div>
      </div>

      {/* --- RIGHT SIDE: Text & Buttons --- */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex w-full flex-1 flex-col justify-center lg:w-1/2 lg:pl-10"
      >
        <motion.div
          variants={itemVariants}
          className="mb-4 flex items-center gap-2"
        >
          <span className="h-1 w-8 rounded-full bg-[#F58F7C]"></span>
          <span className="text-sm font-[Nunito_Sans] uppercase tracking-widest text-[#4F4F51] dark:text-[#D6D6D6]">
            Matrix Platform
          </span>
        </motion.div>
        {/* THE TYPEWRITER HEADING */}
        <motion.h1
          variants={itemVariants}
          // 1. ADDED: min-h-[2.4em] to lock the height so it never pushes the paragraph down.
          className="mb-6 min-h-[2.4em] text-5xl font-[Nunito_Sans] leading-[1.1] tracking-tight text-[#2C2B30] dark:text-[#D6D6D6] sm:text-6xl md:text-7xl"
        >
          By the <br />
          {/* 2. CHANGED to inline-block and ADDED whitespace-nowrap */}
          <span className="inline-block whitespace-nowrap bg-gradient-to-r from-[#F58F7C] to-[#F2C4CE] bg-clip-text text-transparent">
            {currentText}
            {/* Blinking Cursor */}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
              // 3. Changed to inline-block to ensure it lines up perfectly
              className="ml-1 inline-block h-[0.8em] w-[3px] bg-[#F58F7C]"
            />
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mb-10 max-w-lg text-lg leading-relaxed text-[#4F4F51]/80 dark:text-[#D6D6D6]/70"
        >
          Adding up the stories that make your team successful. A beautifully
          engineered project management experience designed to keep you in flow.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col gap-4 sm:flex-row"
        >
          {/* Get Started -> Clerk Sign Up */}
          <SignUpButton mode="modal">
            <button className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#2C2B30] px-8 py-4 text-base font-[Nunito_Sans]-semibold text-white shadow-xl transition-all hover:scale-105 hover:bg-[#4F4F51] active:scale-95 dark:bg-[#F58F7C] dark:text-[#2C2B30] dark:hover:bg-[#F2C4CE]">
              Get Started for Free
              <svg
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          </SignUpButton>

          {/* View Demo -> Navigate to /demo */}
          <button
            onClick={onTryDemo}
            className="flex items-center justify-center gap-2 rounded-full border-2 border-[#2C2B30]/10 bg-transparent px-8 py-4 text-base font-[Nunito_Sans]-semibold text-[#2C2B30] transition-all hover:border-[#2C2B30]/30 hover:bg-[#2C2B30]/5 dark:border-[#D6D6D6]/20 dark:text-[#D6D6D6] dark:hover:border-[#D6D6D6]/40 dark:hover:bg-[#D6D6D6]/10 active:scale-95"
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
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            View Demo
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HomeLand;
