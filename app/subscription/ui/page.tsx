"use client";

import { useState } from "react";
import Sub from "@/components/ui/subscription";
import Sidebar from "@/components/ui/CollSide";

export default function UI(): any {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div>
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ${
          isCollapsed ? "ml-16" : "ml-64"
        }`}
      >
        <Sub />
      </div>
    </div>
  );
}
