"use client";

import { useState } from "react";
import Sidebar from "@/components/ui/CollSide";
import ConversationDashboard from "@/components/ui/conversational-header";

export default function DashboardLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Automatically determine the sidebar width
  const sidebarWidth = isCollapsed ? "64px" : "256px";

  // Optional: alert height could be dynamic or fixed
  const alertHeight = "48px";

  return (
    <div>
      {/* Sidebar component */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      {/* Main content area */}
      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ${
          isCollapsed ? "ml-16" : "ml-64"
        }`}
      >
        {/* Pass layout props once here */}
        <ConversationDashboard
          isCollapsedSidebar={isCollapsed}
          sidebarWidth={sidebarWidth}
          alertHeight={alertHeight}
        />
      </div>
    </div>
  );
}

// // src/app/ui/page.tsx
// "use client";

// import { useState } from "react";
// import Sidebar from "@/components/ui/CollSide";
// import ConversationDashboard from "@/components/ui/conversational-header"; // Ensure this path is correct

// export default function UI(): any {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   // Define sidebar widths as constants for clarity and easier adjustments
//   const collapsedSidebarWidth = "64px"; // Tailwind's 'w-16' is 4rem = 64px
//   const expandedSidebarWidth = "256px"; // Tailwind's 'w-64' is 16rem = 256px

//   // Get the current sidebar width based on the state
//   const currentSidebarWidth = isCollapsed
//     ? collapsedSidebarWidth
//     : expandedSidebarWidth;

//   // Approximate height of your alert. Adjust this value if your alert's actual height changes.
//   // You can inspect it in the browser developer tools to get an exact pixel height.
//   const ALERT_HEIGHT = "50px"; // Example: Adjust based on your alert's actual height

//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar - Remains fixed */}
//       <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

//       {/* Main content area
//           This 'main' tag handles pushing the entire content block to the right,
//           clearing space for the fixed sidebar.
//           The 'flex-1' ensures it takes up the remaining horizontal space.
//       */}
//       <main
//         className="flex-1 transition-all duration-300 min-h-screen relative"
//         style={{
//           marginLeft: currentSidebarWidth, // Dynamically pushes content right
//         }}
//       >
//         {/* Render ConversationDashboard inside the main content area */}
//         <ConversationDashboard
//           sidebarWidth={currentSidebarWidth} // Pass the dynamic width for alert positioning
//           alertHeight={ALERT_HEIGHT} // Pass the alert height for content padding
//         />
//       </main>
//     </div>
//   );
// }