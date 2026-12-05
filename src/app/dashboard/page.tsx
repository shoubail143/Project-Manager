// src/app/dashboard/page.tsx
import Homemain from "@/components/Home/HomeMain";
import Navbar from "@/components/Navbar/page";

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF9F6] dark:bg-[#2C2B30] transition-colors duration-500">
      <Navbar />
      <Homemain />
    </div>
  );
}
