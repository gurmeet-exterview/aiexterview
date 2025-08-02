"use client";

import { useState } from "react";
import VoiceManagement from "@/components/ui/voices-ui";
import Sidebar from "@/components/ui/CollSide";

export default function UI(): any {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* Sidebar: only occupies space on desktop, overlays on mobile */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} className="" />

      {/* Main content */}
      <div
        className={`
          flex flex-col w-full transition-all duration-300 ease-in-out 
          ${isCollapsed ? "md:ml-16" : "md:ml-64"}
        `}
      >
        <VoiceManagement />
      </div>
    </div>
  );
}
