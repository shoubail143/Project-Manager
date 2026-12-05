// src/app/page.tsx
"use client";

import React, { useState } from "react";
import { Show } from "@clerk/nextjs";
import HomeLand from "@/components/Home/HomeLand";
import HomeDemo from "@/components/Home/HomeDemo";
import Homemain from "../components/Home/HomeMain";
import Navbar from "@/components/Navbar/page";

export default function Page() {
  // This state is ONLY used for the Guest (signed-out) view
  const [isDemoMode, setIsDemoMode] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] dark:bg-[#2C2B30] transition-colors duration-500">
      <Navbar />
      {/* =========================================
          1. LOGGED IN USER -> Real Dashboard
      ========================================= */}
      <Show when="signed-in">
        {/* 
            Homemain.tsx already has the Sidebar and Navbar inside it! 
            So we don't add them here.
        */}
        <Homemain />
      </Show>

      {/* =========================================
          2. GUEST (SIGNED OUT) -> Landing or Demo
      ========================================= */}
      <Show when="signed-out">
        {isDemoMode ? (
          /* 
             HomeDemo.tsx also has the Sidebar and Navbar inside it!
             We don't need to wrap it in a flex div or add a Navbar here.
          */
          <HomeDemo onExitDemo={() => setIsDemoMode(false)} />
        ) : (
          /* 
             HomeLand is just the landing page. It has NO sidebar. 
             It renders the big hero section with the buttons.
          */
          <HomeLand onTryDemo={() => setIsDemoMode(true)} />
        )}
      </Show>
    </div>
  );
}
