"use client";

import { useState, useEffect, JSX } from "react";
import Sub from "@/components/ui/subscription";
import Sidebar from "@/components/ui/CollSide";

export default function MainLayout(): JSX.Element {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsCollapsed(true); // Collapse on small screens
      } else {
        setIsCollapsed(false); // Expand on larger screens
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize(); // Initialize on load

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row">
      {/* Sidebar (responsive) */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main content */}
      <div
        className={`
          flex flex-col flex-1 transition-all duration-300
          md:pt-12
          ${isCollapsed ? "md:ml-16" : "md:ml-64"}
          overflow-y-auto
        `}
      >
        <Sub isCollapsed={isCollapsed} isMobileOpen={isMobileOpen} />
      </div>
    </div>
  );
}
