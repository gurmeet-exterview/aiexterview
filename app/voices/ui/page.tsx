// "use client";

// import { useState } from "react";
// import VoiceManagement from "@/components/ui/voices-ui";
// import Sidebar from "@/components/ui/CollSide";

// export default function UI(): any {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   return (
//     <div>
//       <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
//       <div
//         className={`flex flex-col min-h-screen transition-all duration-300 ${
//           isCollapsed ? "ml-16" : "ml-64 px-6 py-4"
//         }`}
//       >
//         <VoiceManagement />
//       </div>
//     </div>
//   );
// }

// test code 
// "use client";

// import { useState } from "react";
// import VoiceManagement from "@/components/ui/voices-ui";
// import Sidebar from "@/components/ui/CollSide";

// export default function UI(): any {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   return (
//     <div className="flex">
//       {/* Sidebar */}
//       <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

//       {/* Main content */}
//       <div
//         className={`flex flex-col min-h-screen w-full transition-all duration-300 ease-in-out 
//           pt-4 
//           ${isCollapsed ? "lg:ml-16" : "lg:ml-64" }
//         `}
//       >
//         <VoiceManagement />
//       </div>
//     </div>
//   );
// }

// new code 

"use client";

import { useState } from "react";
import VoiceManagement from "@/components/ui/voices-ui";
import Sidebar from "@/components/ui/CollSide";

export default function UI(): any {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* Sidebar: only occupies space on desktop, overlays on mobile */}
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      {/* Main content */}
      <div
        className={`
          flex flex-col w-full transition-all duration-300 ease-in-out pt-4
          ${isCollapsed ? "md:ml-16" : "md:ml-64"}
        `}
      >
        <VoiceManagement />
      </div>
    </div>
  );
}
