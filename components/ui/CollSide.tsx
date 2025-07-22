// // src/components/Sidebar.tsx
// "use client"
// import React, { useState } from 'react';
// import {
//   Home,
//   LayoutGrid,
//   History,
//   Eye,
//   Settings,
//   ChevronLeft, // Icon for collapsing
//   ChevronRight, // Icon for expanding
// } from 'lucide-react';
// import { cn } from '@/lib/utils';

// // Re-usable NavItem component
// interface NavItemProps {
//   icon: React.ElementType;
//   label: string;
//   href: string;
//   isActive?: boolean;
//   isCollapsed: boolean; // New prop to handle collapse state
// }

// const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, href, isActive, isCollapsed }) => {
//   return (
//     <li>
//       <a
//         href={href}
//         className={cn(
//           'flex items-center p-2 rounded-lg text-sm transition-all duration-200',
//           'text-gray-700 hover:bg-gray-100', // Default state
//           isActive && 'bg-blue-50 text-blue-700 font-semibold hover:bg-blue-100', // Active state
//           isCollapsed ? 'justify-center' : '' // Center content when collapsed
//         )}
//       >
//         <Icon className={cn('h-5 w-5', isCollapsed ? '' : 'mr-3')} />
//         {!isCollapsed && <span>{label}</span>} {/* Hide label when collapsed */}
//       </a>
//     </li>
//   );
// };

// const Sidebar: React.FC = () => {
//   const [isCollapsed, setIsCollapsed] = useState(false); // State to manage collapse

//   const toggleSidebar = () => {
//     setIsCollapsed(!isCollapsed);
//   };

//   return (
//     <aside
//       className={cn(
//         'h-screen p-5 shadow-lg flex flex-col transition-all duration-300 ease-in-out',
//         isCollapsed ? 'w-20 bg-white' : 'w-64 bg-white' // Adjust width based on state
//       )}
//     >
//       {/* Sidebar Header */}
//       <div className="flex justify-between items-center pb-5 border-b border-gray-200 mb-5">
//         {!isCollapsed && (
//           <span className="text-xl font-bold text-gray-800">ElevenLabs</span>
//         )}
//         {/* Toggle button for collapse */}
//         <button
//           onClick={toggleSidebar}
//           className={cn(
//             'h-6 w-6 border border-gray-300 rounded flex items-center justify-center cursor-pointer',
//             'transition-transform duration-300 ease-in-out',
//             isCollapsed ? 'ml-auto' : '' // Push button to the right when collapsed
//           )}
//           aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//         >
//           {isCollapsed ? (
//             <ChevronRight className="h-4 w-4 text-gray-600" />
//           ) : (
//             <ChevronLeft className="h-4 w-4 text-gray-600" />
//           )}
//         </button>
//       </div>

//       {/* Navigation - Top Group */}
//       <nav className="space-y-1 flex-grow"> {/* Added flex-grow to push section title down */}
//         <ul className="list-none p-0 m-0">
//           <NavItem icon={Home} label="Dashboard" href="#" isActive={true} isCollapsed={isCollapsed} />
//           <NavItem icon={LayoutGrid} label="Voice Lab" href="#" isCollapsed={isCollapsed} />
//           <NavItem icon={History} label="History" href="#" isCollapsed={isCollapsed} />
//         </ul>

//         {/* Section Title */}
//         {!isCollapsed && ( // Hide section title when collapsed
//           <div className="text-xs uppercase text-gray-500 mt-5 mb-2 pl-2 tracking-wide">
//             Conversational
//           </div>
//         )}

//         {/* Navigation - Bottom Group */}
//         <ul className="list-none p-0 m-0">
//           <NavItem icon={Eye} label="Conversational AI" href="#" isCollapsed={isCollapsed} />
//           <NavItem icon={Settings} label="Conversational AI Settings" href="#" isCollapsed={isCollapsed} />
//         </ul>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;

// src/components/Sidebar.tsx
// "use client";
// import React, { useState } from 'react';
// import {
//   Home,
//   LayoutGrid,
//   History,
//   Eye,
//   Settings,
//   ChevronLeft, // Icon for collapsing
//   ChevronRight, // Icon for expanding
// } from 'lucide-react';
// import { cn } from '@/lib/utils'; // Assuming you have the cn helper from shadcn
// import { Button } from '@/components/ui/button'; // Import Shadcn Button

// // --- NavItem Component ---
// interface NavItemProps {
//   icon: React.ElementType;
//   label: string;
//   href: string;
//   isActive?: boolean;
//   isCollapsed: boolean;
// }

// const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, href, isActive, isCollapsed }) => {
//   return (
//     <li>
//       <a
//         href={href}
//         className={cn(
//           'flex items-center p-2 rounded-lg text-sm transition-all duration-200',
//           'text-gray-700 hover:bg-gray-100', // Default state styling
//           isActive && ' text-gray-700 font-semibold hover:bg-gray-100', // Active state styling
//           isCollapsed ? 'justify-center' : '' // Center content (icon only) when collapsed
//         )}
//       >
//         <Icon className={cn('h-5 w-5', isCollapsed ? '' : 'mr-3')} />
//         {!isCollapsed && <span>{label}</span>}
//       </a>
//     </li>
//   );
// };

// // --- Sidebar Component ---
// const Sidebar: React.FC = () => {
//   const [isCollapsed, setIsCollapsed] = useState(false);

//   const toggleSidebar = () => {
//     setIsCollapsed(!isCollapsed);
//   };

//   return (
//     <aside
//       className={cn(
//         'h-screen p-5 shadow-lg flex flex-col transition-all duration-300 ease-in-out',
//         'bg-white',
//         isCollapsed ? 'w-20' : 'w-64'
//       )}
//     >
//       {/* Sidebar Header Section */}
//       <div className="flex justify-between items-center pb-5 border-b border-gray-200 mb-5">
//         {/* ElevenLabs text - conditionally displayed */}
//         {!isCollapsed && (
//           <span className="text-xl font-bold text-gray-800">IIElevenLabs</span>
//         )}

//         {/* The SINGLE icon box on the right, now serving as the collapse/expand toggle */}
//         <Button
//           variant="outline" // Provides a bordered, transparent button style
//           size="icon"       // Makes it a square button suitable for an icon
//           className={cn(
//             'h-6 w-6',           // Fixed height and width (24x24px)
//             'border-gray-300',    // Specific light gray border color
//             'rounded',            // Apply rounded corners
//             'shadow-sm',          // Add a subtle box shadow for depth
//             'text-gray-600',      // Color for the icon inside
//             'p-0',                // Remove default padding that might come from Shadcn button
//             isCollapsed ? 'mx-auto' : '' // Center when collapsed, otherwise it will naturally be on the right
//           )}
//           onClick={toggleSidebar} // This button now explicitly toggles the sidebar
//           aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//         >
//           {/* Icon changes based on sidebar state */}
//           {isCollapsed ? (
//             <ChevronRight className="h-4 w-4" /> // Show right arrow when collapsed
//           ) : (
//             <ChevronLeft className="h-4 w-4" /> // Show left arrow when open
//           )}
//         </Button>
//         {/* Removed the additional PanelRight button here */}
//       </div>

//       {/* Navigation Section */}
//       <nav className="space-y-1 flex-grow font-semibold">
//         <ul className="list-none p-0 m-0">
//           <NavItem icon={Home} label="Dashboard" href="/conversation/ui" isActive={true} isCollapsed={isCollapsed} />
//           <NavItem icon={LayoutGrid} label="Voice Lab" href="/voices/ui" isActive={true} isCollapsed={isCollapsed} />
//           <NavItem icon={History} label="History" href="#" isActive={true} isCollapsed={isCollapsed} />
//         </ul>

//         {!isCollapsed && (
//           <div className="text-xs uppercase text-gray-500 mt-5 mb-2 pl-2 tracking-wide">
//             Conversational
//           </div>
//         )}

//         <ul className="list-none p-0 m-0">
//           <NavItem icon={Eye} label="Conversational AI" href="" isCollapsed={isCollapsed} />
//           <NavItem icon={Settings} label="Conversational AI Settings" href="/conversation/setting" isCollapsed={isCollapsed} />
//         </ul>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;

// src/components/Sidebar.tsx
"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  History,
  Eye,
  Settings,
  PanelLeft,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";


interface NavItemProps {
  icon: React.ElementType;
  label: string;
  href: string;
  isActive?: boolean;
  isCollapsed: boolean;
}

const NavItem: React.FC<NavItemProps> = ({
  icon: Icon,
  label,
  href,
  isActive,
  isCollapsed,
}) => (
  <li>
    <a
      href={href}
      className={cn(
        "flex items-center rounded-lg text-sm transition-all duration-200",
        "text-gray-600 hover:bg-gray-50",
        "font-normal",
        isActive && "bg-gray-100 text-gray-900 font-semibold",
        isCollapsed
          ? "justify-center w-12 h-12 flex items-center"
          : "px-4 py-2"
      )}
      title={isCollapsed ? label : undefined}
    >
      <Icon className={cn("h-6 w-6", isCollapsed ? "" : "mr-3")} />
      {!isCollapsed && <span className="whitespace-nowrap">{label}</span>}
    </a>
  </li>
);

const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <aside
      className={cn(
        "h-screen p-3 flex flex-col transition-all duration-300 ease-in-out bg-white border-r border-gray-200 select-none",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Brand Area */}
      <div className="flex items-center mb-6 relative">
        {isCollapsed ? (
          <div className="flex items-center justify-center w-full">
            <PanelLeft
              className="h-6 w-6 text-gray-800 cursor-pointer"
              onClick={toggleSidebar}
              role="button"
              tabIndex={0}
              aria-label="Toggle sidebar"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleSidebar();
              }}
            />
          </div>
        ) : (
          <>
            <span className="text-xl font-bold text-gray-800 flex-grow">
              IIElevenLabs
            </span>
            <PanelLeft
              className="h-6 w-6 text-gray-800 cursor-pointer rotate-180"
              onClick={toggleSidebar}
              role="button"
              tabIndex={0}
              aria-label="Toggle sidebar"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleSidebar();
              }}
            />
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-col space-y-2 flex-grow">
        <ul
          className={cn(
            "list-none p-0 m-0 flex flex-col",
            isCollapsed ? "items-center space-y-2" : "space-y-2"
          )}
        >
          <NavItem
            icon={Home}
            label="Home"
            href=""
            isActive={pathname === ""}
            isCollapsed={isCollapsed}
          />
          <NavItem
            icon={LayoutGrid}
            label="Voice Lab"
            href="/voices/ui"
            isActive={pathname === "/voices/ui"}
            isCollapsed={isCollapsed}
          />
          <NavItem
            icon={History}
            label="History"
            href="/history"
            isActive={pathname === "/history"}
            isCollapsed={isCollapsed}
          />
          <NavItem
            icon={Eye}
            label="Conversational AI"
            href="/conversation/ui"
            isActive={pathname === "/conversation/ui"}
            isCollapsed={isCollapsed}
          />
          <NavItem
            icon={Settings}
            label="Settings"
            href="/conversation/setting"
            isActive={pathname === "/conversation/setting"}
            isCollapsed={isCollapsed}
          />
        </ul>
      </nav>

      {/* Upgrade Button */}
      <div className={cn("mt-4", isCollapsed ? "flex justify-center" : "px-3")}>
        <Link
          href="/subscription/ui"
          className={cn(
            "flex items-center w-full rounded-full border text-sm font-medium transition-colors",
            "hover:bg-muted hover:text-accent-foreground text-foreground border-muted bg-background",
            isCollapsed ? "justify-center h-10 w-10" : "px-4 py-2"
          )}
        >
          <Zap className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
          {!isCollapsed && <span>Upgrade</span>}
        </Link>

      </div>
    </aside>
  );
};

export default Sidebar;
