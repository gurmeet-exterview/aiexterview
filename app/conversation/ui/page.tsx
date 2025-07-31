// "use client";

// import { useState } from "react";
// import Sidebar from "@/components/ui/CollSide";
// import ConversationDashboard from "@/components/ui/conversational-header";

// export default function DashboardLayout() {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   // Automatically determine the sidebar width
//   const sidebarWidth = isCollapsed ? "64px" : "256px";

//   // Optional: alert height could be dynamic or fixed
//   const alertHeight = "48px";

//   return (
//     <div>
//       {/* Sidebar component */}
//       <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

//       {/* Main content area */}
//       <div
//         className={`flex flex-col min-h-screen transition-all duration-300 ${
//           isCollapsed ? "ml-16" : "ml-64"
//         }`}
//       >
//         {/* Pass layout props once here */}
//         <ConversationDashboard
//           isCollapsedSidebar={isCollapsed}
//           sidebarWidth={sidebarWidth}
//           alertHeight={alertHeight}
//         />
//       </div>
//     </div>
//   );
// }

// // src/app/ui/page.tsx
// "use client";

// import { useState } from "react";
// import Sidebar from "@/components/ui/CollSide";
// import ConversationDashboard from "@/components/ui/conversational-header";

// export default function DashboardLayout() {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   // Sidebar widths for desktop
//   const sidebarWidth = isCollapsed ? "64px" : "256px";

//   // Optional alert height
//   const alertHeight = "48px";

//   return (
//     <div className="min-h-screen w-full flex flex-col md:flex-row">
//       {/* Sidebar overlays on mobile, static on desktop */}
//       <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

//       {/* Main content area */}
//       <div
//         className={`
//           flex flex-col w-full transition-all duration-300 
//           pt-4 
//           ${isCollapsed ? "md:ml-16" : "md:ml-64"}
//         `}
//       >
//         <ConversationDashboard
//           isCollapsedSidebar={isCollapsed}
//           sidebarWidth={sidebarWidth}
//           alertHeight={alertHeight}
//         />
//       </div>
//     </div>
//   );
// }

// new code 
"use client";

import { useState } from "react";
import Sidebar from "@/components/ui/CollSide";
import ConversationDashboard from "@/components/ui/conversational-header";

export default function DashboardLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Sidebar width for desktop
  const sidebarWidth = isCollapsed ? 64 : 256; // in px
  // Sidebar height for mobile
  const sidebarHeight = isCollapsed ? 48 : 64; // in px

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        className={`
          fixed top-0 left-0 right-0 h-[${sidebarHeight}px] bg-white z-40 flex items-center px-4
          md:static md:h-screen md:w-[${sidebarWidth}px] md:flex-col md:px-0
          transition-all duration-300
          ${isCollapsed ? "h-12 md:w-16" : "h-16 md:w-64"}
        `}
      />

      {/* Main content */}
      <main
        className="flex-1 overflow-y-auto transition-all duration-300"
        style={{
          marginTop: sidebarHeight, // margin top for mobile
          marginLeft: 0,            // default no margin on mobile
        }}
      >
        {/* Desktop marginLeft adjusts based on sidebar width */}
        <style jsx>{`
          @media (min-width: 768px) {
            main {
              margin-top: 0 !important;
              margin-left: ${sidebarWidth}px !important;
            }
          }
        `}</style>

        <ConversationDashboard
          isCollapsedSidebar={isCollapsed}
          sidebarWidth={`${sidebarWidth}px`}
          alertHeight={`${sidebarHeight}px`}
        />
      </main>
    </div>
  );
}
