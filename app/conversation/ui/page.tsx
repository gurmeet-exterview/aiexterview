// src/app/ui/page.tsx (or similar, where your main layout is)
"use client";

import { useState } from "react";
// import VoiceManagement from "@/components/ui/voices-ui"; // Keeping this commented for now, as the prompt is about ConversationDashboard
import Sidebar from "@/components/ui/CollSide";
import ConversationDashboard from "@/components/ui/conversational-header";

export default function UI(): any {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Define sidebar widths as constants for clarity and easier adjustments
  const collapsedSidebarWidth = "64px"; // Tailwind's 'w-16' is 4rem = 64px
  const expandedSidebarWidth = "256px"; // Tailwind's 'w-64' is 16rem = 256px

  // Get the current sidebar width based on the state
  const currentSidebarWidth = isCollapsed
    ? collapsedSidebarWidth
    : expandedSidebarWidth;

  // Approximate height of your alert (adjust if needed)
  const ALERT_HEIGHT = "50px";

  return (
    <div className="flex"> {/* Use flex to correctly position sidebar and main content */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      {/* Main content area */}
      <main
        className="flex-1 transition-all duration-300 min-h-screen"
        style={{
          marginLeft: currentSidebarWidth, // Pushes main content right
        }}
      >
        {/* Render ConversationDashboard inside the main content area */}
        <ConversationDashboard
          isCollapsedSidebar={isCollapsed} // Pass the state
          sidebarWidth={currentSidebarWidth} // Pass the dynamic width
          alertHeight={ALERT_HEIGHT} // Pass the alert height
        />
      </main>
    </div>
  );
}
// "use client";

// import { useState } from "react";
// import ConversationDashboard from "@/components/ui/conversational-header";
// import Sidebar from "@/components/ui/CollSide";

// export default function UI(): any {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   return (
//     <div>
//       <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
//       <div
//         className={`flex flex-col min-h-screen transition-all duration-300 ${
//           isCollapsed ? "ml-16" : "ml-64"
//         }`}
//       >
//         <ConversationDashboard />
//       </div>
//     </div>
//   );
// }
