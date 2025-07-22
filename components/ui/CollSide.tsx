
// // src/components/Sidebar.tsx
// "use client";

// import React from "react";
// import { usePathname } from "next/navigation";
// import {
//   Home,
//   LayoutGrid,
//   History,
//   Eye,
//   Settings,
//   PanelLeft,
//   Zap,
// } from "lucide-react";
// import { cn } from "@/lib/utils";
// import Link from "next/link";

// interface NavItemProps {
//   icon: React.ElementType;
//   label: string;
//   href: string;
//   isActive?: boolean;
//   isCollapsed: boolean;
// }

// interface SidebarProps {
//   isCollapsed: boolean;
//   setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
// }

// const NavItem: React.FC<NavItemProps> = ({
//   icon: Icon,
//   label,
//   href,
//   isActive,
//   isCollapsed,
// }) => (
//   <li>
//     <a
//       href={href}
//       className={cn(
//         "flex items-center rounded-lg text-sm transition-all duration-200",
//         "text-gray-600 hover:bg-gray-50",
//         "font-normal",
//         isActive && "bg-gray-100 text-gray-900 font-semibold",
//         isCollapsed
//           ? "justify-center w-12 h-12 flex items-center"
//           : "px-4 py-2"
//       )}
//       title={isCollapsed ? label : undefined}
//     >
//       <Icon className={cn("h-6 w-6", !isCollapsed && "mr-3")} />
//       {!isCollapsed && <span className="whitespace-nowrap">{label}</span>}
//     </a>
//   </li>
// );

// const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
//   const pathname = usePathname();

//   const toggleSidebar = () => {
//     setIsCollapsed((prev) => !prev);
//   };

//   return (
//     <aside
//       className={cn(
//         "fixed top-0 left-0 h-screen z-50 p-3 flex flex-col transition-all duration-300 ease-in-out bg-white border-r border-gray-200 select-none",
//         isCollapsed ? "w-16" : "w-64"
//       )}
//     >
//       {/* Brand Area */}
//       <div className="flex items-center mb-6 relative">
//         {isCollapsed ? (
//           <div className="flex items-center justify-center w-full">
//             <PanelLeft
//               className="h-6 w-6 text-gray-800 cursor-pointer"
//               onClick={toggleSidebar}
//               role="button"
//               tabIndex={0}
//               aria-label="Toggle sidebar"
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" || e.key === " ") toggleSidebar();
//               }}
//             />
//           </div>
//         ) : (
//           <>
//             <span className="text-xl font-bold text-gray-800 flex-grow">
//               IIElevenLabs
//             </span>
//             <PanelLeft
//               className="h-6 w-6 text-gray-800 cursor-pointer rotate-180"
//               onClick={toggleSidebar}
//               role="button"
//               tabIndex={0}
//               aria-label="Toggle sidebar"
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" || e.key === " ") toggleSidebar();
//               }}
//             />
//           </>
//         )}
//       </div>

//       {/* Navigation */}
//       <nav className="flex flex-col space-y-2 flex-grow">
//         <ul
//           className={cn(
//             "list-none p-0 m-0 flex flex-col",
//             isCollapsed ? "items-center space-y-2" : "space-y-2"
//           )}
//         >
//           <NavItem
//             icon={Home}
//             label="Home"
//             href="/Home"
//             isActive={pathname === "/Home"}
//             isCollapsed={isCollapsed}
//           />
//           <NavItem
//             icon={LayoutGrid}
//             label="Voice Lab"
//             href="/voices/ui"
//             isActive={pathname === "/voices/ui"}
//             isCollapsed={isCollapsed}
//           />
//           <NavItem
//             icon={History}
//             label="History"
//             href="/history"
//             isActive={pathname === "/history"}
//             isCollapsed={isCollapsed}
//           />
//           <NavItem
//             icon={Eye}
//             label="Conversational AI"
//             href="/conversation/ui"
//             isActive={pathname === "/conversation/ui"}
//             isCollapsed={isCollapsed}
//           />
//           <NavItem
//             icon={Settings}
//             label="Settings"
//             href="/conversation/setting"
//             isActive={pathname === "/conversation/setting"}
//             isCollapsed={isCollapsed}
//           />
//         </ul>
//       </nav>

//       {/* Upgrade Button */}
//       <div className={cn("mt-4", isCollapsed ? "flex justify-center" : "px-3")}>
//         <Link
//           href="/subscription/ui"
//           className={cn(
//             "flex items-center w-full rounded-full border text-sm font-medium transition-colors",
//             "hover:bg-muted hover:text-accent-foreground text-foreground border-muted bg-background",
//             isCollapsed ? "justify-center h-10 w-10" : "px-4 py-2"
//           )}
//         >
//           <Zap className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
//           {!isCollapsed && <span>Upgrade</span>}
//         </Link>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  History,
  Settings,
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

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

// Custom Earth icon (for Conversational AI)
const Earth = (props: any) => (
  <div className={cn("flex items-center justify-center text-black", props.className)}>
    <svg
      width="1.25rem"
      height="1.25rem"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      color="currentColor"
    >
      <circle cx="9.99999" cy="10" r="7.29167" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.375 15C11.1458 15 10 8.5 17 9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 16C9.5 16.5 8.50001 11 2.56034 11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  </div>
);

// Custom Toggle Icon SVG
const CustomToggleIcon = ({ className }: { className?: string }) => (
  <svg
    width="20px"
    height="20px"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    color="currentColor"
    className={className}
  >
    <rect
      x="7"
      y="6.5"
      width="7"
      height="1.5"
      rx="0.75"
      transform="rotate(90 7 6.5)"
      fill="currentColor"
    />
    <rect
      x="3"
      y="4"
      width="14"
      height="12"
      rx="2.8"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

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
        "flex items-center rounded-lg text-sm font-semibold transition-all duration-200",
        "text-gray-800 hover:bg-gray-100",
        isActive && "bg-gray-100 text-gray-900 font-semibold",
        isCollapsed ? "justify-center w-12 h-12" : "px-4 py-2"
      )}
      title={isCollapsed ? label : undefined}
    >
      <Icon className={cn("h-6 w-6", !isCollapsed && "mr-3")} />
      {!isCollapsed && <span className="whitespace-nowrap">{label}</span>}
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 h-screen z-50 p-3 flex flex-col transition-all duration-300 ease-in-out bg-white border-r border-gray-200 select-none",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Brand Area */}
      <div className="flex items-center mb-6 relative">
        {isCollapsed ? (
          <div className="relative group w-full flex items-center justify-center">
            {/* "II" text when collapsed */}
            <span className="text-lg font-bold text-gray-800 transition-opacity duration-200 group-hover:opacity-0">
              II
            </span>

            {/* Custom Icon on hover */}
            <div
              className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
              onClick={toggleSidebar}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleSidebar();
              }}
            >
              <CustomToggleIcon className="text-gray-800 h-5 w-5" />
            </div>
          </div>
        ) : (
          <>
            <span className="text-xl font-bold text-gray-800 flex-grow">
              IIElevenLabs
            </span>
            <div
              className="cursor-pointer"
              onClick={toggleSidebar}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") toggleSidebar();
              }}
            >
              <CustomToggleIcon className="h-6 w-6 text-gray-800 rotate-180" />
            </div>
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
            href="/Home"
            isActive={pathname === "/Home"}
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
            icon={Earth}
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
