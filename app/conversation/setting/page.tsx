

// // new for side 
// "use client";

// import React, { useState } from "react";
// import Setting from "@/components/ui/conversational-setting";
// import Sidebar from "@/components/ui/CollSide";

// export default function UI(): React.ReactElement {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   return React.createElement(
//     React.Fragment,
//     null,
//     React.createElement(Sidebar),
//     React.createElement(
//       "div",
//       {
//         className: `flex flex-col min-h-screen transition-all duration-300 pt-4 ${
//           // Apply margin-left only on md screens and above
//           isCollapsed ? "md:ml-16" : "md:ml-64"
//         }`,
//       },
//       React.createElement(Setting)
//     )
//   );
// }


"use client";

import { useState } from "react";
import Sidebar from "@/components/ui/CollSide";
import SettingComponent from "@/components/conversation/setting";
import ConversationSetting from "@/components/ui/conversational-setting";

export default function SettingLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Sidebar width for desktop
  const sidebarWidth = isCollapsed ? 64 : 256; // in px
  // Sidebar height for mobile
  const sidebarHeight = isCollapsed ? 48 : 5; // in px

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Sidebar */}
      <Sidebar
       isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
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

        <ConversationSetting
          isCollapsedSidebar={isCollapsed}
          sidebarWidth={`${sidebarWidth}px`}
          alertHeight={`${sidebarHeight}px`}
        />
      </main>
    </div>
  );
}

