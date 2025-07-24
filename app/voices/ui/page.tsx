"use client";

import { useState } from "react";
import VoiceManagement from "@/components/ui/voices-ui";
import Sidebar from "@/components/ui/CollSide";

export default function UI(): any {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div>
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ${
          isCollapsed ? "ml-16" : "ml-64 px-6 py-4"
        }`}
      >
        <VoiceManagement />
      </div>
    </div>
  );
}
