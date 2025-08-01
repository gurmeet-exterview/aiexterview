// "use client";

// import React from "react";
// import { usePathname } from "next/navigation";
// import {
//   Home,
//   LayoutGrid,
//   History,
//   Settings,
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

// // Custom Earth icon (for Conversational AI)
// const Earth = (props: any) => (
//   <div className={cn("flex items-center justify-center text-black", props.className)}>
//     <svg
//       width="1.25rem"
//       height="1.25rem"
//       viewBox="0 0 20 20"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       color="currentColor"
//     >
//       <circle cx="9.99999" cy="10" r="7.29167" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M4.375 15C11.1458 15 10 8.5 17 9" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M14 16C9.5 16.5 8.50001 11 2.56034 11" stroke="currentColor" strokeWidth="1.5" />
//     </svg>
//   </div>
// );

// // Custom Toggle Icon SVG
// const CustomToggleIcon = ({ className }: { className?: string }) => (
//   <svg
//     width="20px"
//     height="20px"
//     viewBox="0 0 20 20"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     color="currentColor"
//     className={className}
//   >
//     <rect
//       x="7"
//       y="6.5"
//       width="7"
//       height="1.5"
//       rx="0.75"
//       transform="rotate(90 7 6.5)"
//       fill="currentColor"
//     />
//     <rect
//       x="3"
//       y="4"
//       width="14"
//       height="12"
//       rx="2.8"
//       stroke="currentColor"
//       strokeWidth="1.5"
//     />
//   </svg>
// );

// const NavItem: React.FC<NavItemProps> = ({
//   icon: Icon,
//   label,
//   href,
//   isActive,
//   isCollapsed,
// }) => (
//   <li>
//     <Link
//       href={href}
//       className={cn(
//         "flex items-center rounded-lg text-sm font-semibold transition-all duration-200",
//         "text-gray-800 hover:bg-gray-100",
//         isActive && "bg-gray-100 text-gray-900 font-semibold",
//         isCollapsed ? "justify-center w-12 h-12" : "px-4 py-2"
//       )}
//       // title={isCollapsed ? label : undefined}
//     >
//       <Icon className={cn("h-6 w-6", !isCollapsed && "mr-3")} />
//       {!isCollapsed && <span className="whitespace-nowrap">{label}</span>}
//     </Link>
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
//           <div className="relative group w-full flex items-center justify-center">
//             {/* "II" text when collapsed */}
//             <span className="text-lg font-bold text-gray-800 transition-opacity duration-200 group-hover:opacity-0">
//               II
//             </span>

//             {/* Custom Icon on hover */}
//             <div
//               className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
//               onClick={toggleSidebar}
//               role="button"
//               tabIndex={0}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" || e.key === " ") toggleSidebar();
//               }}
//             >
//               <CustomToggleIcon className="text-gray-800 h-5 w-5" />
//             </div>
//           </div>
//         ) : (
//           <>
//             <span className="text-xl font-bold text-gray-800 flex-grow">
//               IIElevenLabs
//             </span>
//             <div
//               className="cursor-pointer"
//               onClick={toggleSidebar}
//               role="button"
//               tabIndex={0}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" || e.key === " ") toggleSidebar();
//               }}
//             >
//               <CustomToggleIcon className="h-6 w-6 text-gray-800 rotate-180" />
//             </div>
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
//           {/* <NavItem
//             icon={Home}
//             label="Home"
//             href="/Home"
//             isActive={pathname === "/Home"}
//             isCollapsed={isCollapsed}
//           /> */}
//           <NavItem
//             icon={LayoutGrid}
//             label="Voice Lab"
//             href="/voices/ui"
//             isActive={pathname === "/voices/ui"}
//             isCollapsed={isCollapsed}
//           />
//           {/* <NavItem
//             icon={History}
//             label="History"
//             href="/history"
//             isActive={pathname === "/history"}
//             isCollapsed={isCollapsed}
//           /> */}
//           <NavItem
//             icon={Earth}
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
//           {/* Upgrade Button */}
//       <div className={cn("mt-4", isCollapsed ? "flex justify-center" : "px-3")}>
//         <Link
//           href="/subscription/ui"
//           className={cn(
//             "flex items-center w-full rounded-lg border text-sm font-medium transition-colors",
//             "hover:bg-muted hover:text-accent-foreground text-foreground border-muted bg-background ",
//             isCollapsed ? "justify-center h-10 w-10" : "px-4 py-2"
//           )}
//         >
//           <Zap className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
//           {!isCollapsed && <span>Upgrade</span>}
//         </Link>
//       </div>
//         </ul>
//       </nav>


//     </aside>
//   );
// };

// export default Sidebar;


// new code for resposive test 
// "use client";

// import React from "react";
// import { usePathname } from "next/navigation";
// import { LayoutGrid, Settings, Zap } from "lucide-react";
// import Link from "next/link";
// import { cn } from "@/lib/utils";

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

// const Earth = (props: any) => (
//   <div className={cn("flex items-center justify-center text-black", props.className)}>
//     <svg
//       width="1.25rem"
//       height="1.25rem"
//       viewBox="0 0 20 20"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       color="currentColor"
//     >
//       <circle cx="10" cy="10" r="7.3" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M4.375 15C11.1458 15 10 8.5 17 9" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M14 16C9.5 16.5 8.5 11 2.56 11" stroke="currentColor" strokeWidth="1.5" />
//     </svg>
//   </div>
// );

// const CustomToggleIcon = ({ className }: { className?: string }) => (
//   <svg
//     width="20px"
//     height="20px"
//     viewBox="0 0 20 20"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     color="currentColor"
//     className={className}
//   >
//     <rect
//       x="7"
//       y="6.5"
//       width="7"
//       height="1.5"
//       rx="0.75"
//       transform="rotate(90 7 6.5)"
//       fill="currentColor"
//     />
//     <rect
//       x="3"
//       y="4"
//       width="14"
//       height="12"
//       rx="2.8"
//       stroke="currentColor"
//       strokeWidth="1.5"
//     />
//   </svg>
// );

// const NavItem: React.FC<NavItemProps> = ({
//   icon: Icon,
//   label,
//   href,
//   isActive,
//   isCollapsed,
// }) => (
//   <li>
//     <Link
//       href={href}
//       className={cn(
//         "flex items-center rounded-lg text-sm font-semibold transition-all duration-200",
//         "text-gray-800 hover:bg-gray-100",
//         isActive && "bg-gray-100 text-gray-900",
//         isCollapsed ? "justify-center w-12 h-12" : "px-4 py-2"
//       )}
//     >
//       <Icon className={cn("h-6 w-6", !isCollapsed && "mr-3")} />
//       {!isCollapsed && <span className="whitespace-nowrap">{label}</span>}
//     </Link>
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
//         "fixed top-0 left-0 h-screen p-3 flex flex-col bg-white border-r border-gray-200 z-50 transition-all duration-300 ease-in-out",
//         isCollapsed ? "w-16" : "w-64"
//       )}
//     >
//       {/* Brand Area */}
//       <div className="flex items-center mb-6 relative">
//         {isCollapsed ? (
//           <div className="relative group w-full flex items-center justify-center">
//             <span className="text-lg font-bold text-gray-800 group-hover:opacity-0 transition-opacity">
//               II
//             </span>
//             <div
//               className="absolute opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
//               onClick={toggleSidebar}
//               role="button"
//               tabIndex={0}
//               onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggleSidebar()}
//             >
//               <CustomToggleIcon className="text-gray-800 h-5 w-5" />
//             </div>
//           </div>
//         ) : (
//           <>
//             <span className="text-xl font-bold text-gray-800 flex-grow">IIElevenLabs</span>
//             <div
//               className="cursor-pointer"
//               onClick={toggleSidebar}
//               role="button"
//               tabIndex={0}
//               onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggleSidebar()}
//             >
//               <CustomToggleIcon className="h-6 w-6 text-gray-800 rotate-180" />
//             </div>
//           </>
//         )}
//       </div>

//       {/* Navigation */}
//       <nav className="flex flex-col space-y-2 flex-grow">
//         <ul className={cn("list-none p-0 m-0 flex flex-col", isCollapsed ? "items-center space-y-2" : "space-y-2")}>
//           <NavItem
//             icon={LayoutGrid}
//             label="Voice Lab"
//             href="/voices/ui"
//             isActive={pathname === "/voices/ui"}
//             isCollapsed={isCollapsed}
//           />
//           <NavItem
//             icon={Earth}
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
//           <div className={cn("mt-4", isCollapsed ? "flex justify-center" : "px-3")}>
//             <Link
//               href="/subscription/ui"
//               className={cn(
//                 "flex items-center w-full rounded-lg border text-sm font-medium transition-colors",
//                 "hover:bg-gray-100 text-gray-800 border-gray-300 bg-white",
//                 isCollapsed ? "justify-center h-10 w-10" : "px-4 py-2"
//               )}
//             >
//               <Zap className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
//               {!isCollapsed && <span>Upgrade</span>}
//             </Link>
//           </div>
//         </ul>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;

// new 
// "use client";

// import React, { useState } from "react";
// import { usePathname } from "next/navigation";
// import { LayoutGrid, Settings, Zap } from "lucide-react";
// import Link from "next/link";
// import { cn } from "@/lib/utils";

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

// const Earth = (props: any) => (
//   <div className={cn("flex items-center justify-center text-black", props.className)}>
//     <svg
//       width="1.25rem"
//       height="1.25rem"
//       viewBox="0 0 20 20"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       color="currentColor"
//     >
//       <circle cx="10" cy="10" r="7.3" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M4.375 15C11.1458 15 10 8.5 17 9" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M14 16C9.5 16.5 8.5 11 2.56 11" stroke="currentColor" strokeWidth="1.5" />
//     </svg>
//   </div>
// );

// const CustomToggleIcon = ({ className }: { className?: string }) => (
//   <svg
//     width="20px"
//     height="20px"
//     viewBox="0 0 20 20"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     color="currentColor"
//     className={className}
//   >
//     <rect
//       x="7"
//       y="6.5"
//       width="7"
//       height="1.5"
//       rx="0.75"
//       transform="rotate(90 7 6.5)"
//       fill="currentColor"
//     />
//     <rect
//       x="3"
//       y="4"
//       width="14"
//       height="12"
//       rx="2.8"
//       stroke="currentColor"
//       strokeWidth="1.5"
//     />
//   </svg>
// );

// const NavItem: React.FC<NavItemProps> = ({
//   icon: Icon,
//   label,
//   href,
//   isActive,
//   isCollapsed,
// }) => (
//   <li>
//     <Link
//       href={href}
//       className={cn(
//         "flex items-center rounded-lg text-sm font-semibold transition-all duration-200",
//         "text-gray-800 hover:bg-gray-100",
//         isActive && "bg-gray-100 text-gray-900",
//         isCollapsed ? "justify-center w-12 h-12" : "px-4 py-2"
//       )}
//     >
//       <Icon className={cn("h-6 w-6", !isCollapsed && "mr-3")} />
//       {!isCollapsed && <span className="whitespace-nowrap">{label}</span>}
//     </Link>
//   </li>
// );

// const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
//   const pathname = usePathname();

//   // 👉 Added: Mobile menu open/close state
//   const [isMobileOpen, setIsMobileOpen] = useState(false);

//   const toggleSidebar = () => {
//     setIsCollapsed((prev) => !prev);
//   };

//   return (
//     <>
//       {/* 👉 Mobile toggle button (visible only on small screens) */}
//       <div className="md:hidden flex items-center justify-between p-4 border-b">
//         <span className="text-xl font-bold text-gray-800">IIElevenLabs</span>
//         <button
//           onClick={() => setIsMobileOpen((prev) => !prev)}
//           className="p-2 text-gray-800"
//         >
//           <CustomToggleIcon className="h-6 w-6" />
//         </button>
//       </div>

//       {/* 👉 Sidebar for both desktop and mobile */}
//       <aside
//         className={cn(
//           "fixed top-0 left-0 h-screen p-3 flex flex-col bg-white border-r border-gray-200 z-50 transition-all duration-300 ease-in-out",
//           isCollapsed ? "w-16" : "w-64",
//           // Hide on mobile unless open
//           "hidden md:flex",
//           isMobileOpen && "flex md:hidden"
//         )}
//       >
//         {/* Brand Area */}
//         <div className="flex items-center mb-6 relative">
//           {isCollapsed ? (
//             <div className="relative group w-full flex items-center justify-center">
//               <span className="text-lg font-bold text-gray-800 group-hover:opacity-0 transition-opacity">
//                 II
//               </span>
//               <div
//                 className="absolute opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
//                 onClick={toggleSidebar}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggleSidebar()}
//               >
//                 <CustomToggleIcon className="text-gray-800 h-5 w-5" />
//               </div>
//             </div>
//           ) : (
//             <>
//               <span className="text-xl font-bold text-gray-800 flex-grow">IIElevenLabs</span>
//               <div
//                 className="cursor-pointer"
//                 onClick={toggleSidebar}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && toggleSidebar()}
//               >
//                 <CustomToggleIcon className="h-6 w-6 text-gray-800 rotate-180" />
//               </div>
//             </>
//           )}
//         </div>

//         {/* Navigation */}
//         <nav className="flex flex-col space-y-2 flex-grow">
//           <ul className={cn("list-none p-0 m-0 flex flex-col", isCollapsed ? "items-center space-y-2" : "space-y-2")}>
//             <NavItem
//               icon={LayoutGrid}
//               label="Voice Lab"
//               href="/voices/ui"
//               isActive={pathname === "/voices/ui"}
//               isCollapsed={isCollapsed}
//             />
//             <NavItem
//               icon={Earth}
//               label="Conversational AI"
//               href="/conversation/ui"
//               isActive={pathname === "/conversation/ui"}
//               isCollapsed={isCollapsed}
//             />
//             <NavItem
//               icon={Settings}
//               label="Settings"
//               href="/conversation/setting"
//               isActive={pathname === "/conversation/setting"}
//               isCollapsed={isCollapsed}
//             />
//             <div className={cn("mt-4", isCollapsed ? "flex justify-center" : "px-3")}>
//               <Link
//                 href="/subscription/ui"
//                 className={cn(
//                   "flex items-center w-full rounded-lg border text-sm font-medium transition-colors",
//                   "hover:bg-gray-100 text-gray-800 border-gray-300 bg-white",
//                   isCollapsed ? "justify-center h-10 w-10" : "px-4 py-2"
//                 )}
//               >
//                 <Zap className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
//                 {!isCollapsed && <span>Upgrade</span>}
//               </Link>
//             </div>
//           </ul>
//         </nav>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;

// "use client";

// import React, { useState, useEffect } from "react";
// import { usePathname } from "next/navigation";
// import { LayoutGrid, Settings, Zap } from "lucide-react";
// import Link from "next/link";
// import { cn } from "@/lib/utils";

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
//   className?: string;
// }

// const Earth = (props: any) => (
//   <div className={cn("flex items-center justify-center text-black", props.className)}>
//     <svg
//       width="1.25rem"
//       height="1.25rem"
//       viewBox="0 0 20 20"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       color="currentColor"
//     >
//       <circle cx="10" cy="10" r="7.3" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M4.375 15C11.1458 15 10 8.5 17 9" stroke="currentColor" strokeWidth="1.5" />
//       <path d="M14 16C9.5 16.5 8.5 11 2.56 11" stroke="currentColor" strokeWidth="1.5" />
//     </svg>
//   </div>
// );

// const CustomToggleIcon = ({ className }: { className?: string }) => (
//   <svg
//     width="20px"
//     height="20px"
//     viewBox="0 0 20 20"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     color="currentColor"
//     className={className}
//   >
//     <rect
//       x="7"
//       y="6.5"
//       width="7"
//       height="1.5"
//       rx="0.75"
//       transform="rotate(90 7 6.5)"
//       fill="currentColor"
//     />
//     <rect
//       x="3"
//       y="4"
//       width="14"
//       height="12"
//       rx="2.8"
//       stroke="currentColor"
//       strokeWidth="1.5"
//     />
//   </svg>
// );

// const NavItem: React.FC<NavItemProps> = ({
//   icon: Icon,
//   label,
//   href,
//   isActive,
//   isCollapsed,
// }) => (
//   <li>
//     <Link
//       href={href}
//       className={cn(
//         "flex items-center rounded-lg text-sm font-semibold transition-all duration-200",
//         "text-gray-800 hover:bg-gray-100",
//         isActive && "bg-gray-100 text-gray-900",
//         isCollapsed ? "justify-center w-12 h-12" : "px-4 py-2"
//       )}
//     >
//       <Icon className={cn("h-6 w-6", !isCollapsed && "mr-3")} />
//       {!isCollapsed && <span className="whitespace-nowrap">{label}</span>}
//     </Link>
//   </li>
// );

// const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
//   const pathname = usePathname();
//   const [isMobileOpen, setIsMobileOpen] = useState(false);

//   // Prevent body scroll when mobile sidebar is open
//   useEffect(() => {
//     document.body.style.overflow = isMobileOpen ? "hidden" : "";
//   }, [isMobileOpen]);

//   const toggleSidebar = () => {
//     setIsCollapsed((prev) => !prev);
//   };

//   return (
//     <>
//       {/* Mobile Top Bar */}
//       <div className="md:hidden flex items-center justify-between p-4 border-b bg-white z-40">
//         {/* <span className="text-xl font-bold text-gray-800">IIElevenLabs</span> */}
//         <button
//           onClick={() => setIsMobileOpen(true)}
//           className="p-2 text-gray-800"
//         >
//           <CustomToggleIcon className="h-6 w-6" />
//         </button>
//       </div>

//       {/* Sidebar Overlay on Mobile */}
//       {isMobileOpen && (
//         <div className="fixed inset-0 z-50 flex md:hidden">
//           {/* Backdrop */}
//           <div
//             className="fixed inset-0 bg-black/30"
//             onClick={() => setIsMobileOpen(false)}
//           />

//           {/* Sidebar */}
//           <aside
//             className={cn(
//               "relative z-50 h-full bg-white p-4 w-64 flex flex-col border-r"
//             )}
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between mb-6">
//               <span className="text-xl font-bold text-gray-800">IIElevenLabs</span>
//               <button onClick={() => setIsMobileOpen(false)}>
//                 <CustomToggleIcon className="rotate-180 text-gray-800 h-6 w-6" />
//               </button>
//             </div>

//             {/* Navigation */}
//             <nav className="flex flex-col space-y-2 flex-grow">
//               <ul className="list-none p-0 m-0 flex flex-col space-y-2">
//                 <NavItem
//                   icon={LayoutGrid}
//                   label="Voice Lab"
//                   href="/voices/ui"
//                   isActive={pathname === "/voices/ui"}
//                   isCollapsed={false}
//                 />
//                 <NavItem
//                   icon={Earth}
//                   label="Conversational AI"
//                   href="/conversation/ui"
//                   isActive={pathname === "/conversation/ui"}
//                   isCollapsed={false}
//                 />
//                 <NavItem
//                   icon={Settings}
//                   label="Settings"
//                   href="/conversation/setting"
//                   isActive={pathname === "/conversation/setting"}
//                   isCollapsed={false}
//                 />
//                 <div className="px-1">
//                   <Link
//                     href="/subscription/ui"
//                     className="flex items-center w-full rounded-lg border text-sm font-medium transition-colors hover:bg-gray-100 text-gray-800 border-gray-300 bg-white px-4 py-2"
//                   >
//                     <Zap className="h-5 w-5 mr-2" />
//                     <span>Upgrade</span>
//                   </Link>
//                 </div>
//               </ul>
//             </nav>
//           </aside>
//         </div>
//       )}

//       {/* Sidebar for Desktop */}
//       <aside
//         className={cn(
//           "hidden md:flex fixed top-0 left-0 h-screen p-3 flex-col bg-white border-r border-gray-200 z-40 transition-all duration-300 ease-in-out",
//           isCollapsed ? "w-16" : "w-64"
//         )}
//       >
//         {/* Brand Area */}
//         <div className="flex items-center mb-6 relative">
//           {isCollapsed ? (
//             <div className="relative group w-full flex items-center justify-center">
//               <span className="text-lg font-bold text-gray-800 group-hover:opacity-0 transition-opacity">
//                 II
//               </span>
//               <div
//                 className="absolute opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
//                 onClick={toggleSidebar}
//               >
//                 <CustomToggleIcon className="text-gray-800 h-5 w-5" />
//               </div>
//             </div>
//           ) : (
//             <>
//               <span className="text-xl font-bold text-gray-800 flex-grow">IIElevenLabs</span>
//               <div
//                 className="cursor-pointer"
//                 onClick={toggleSidebar}
//               >
//                 <CustomToggleIcon className="h-6 w-6 text-gray-800 rotate-180" />
//               </div>
//             </>
//           )}
//         </div>

//         {/* Desktop Navigation */}
//         <nav className="flex flex-col space-y-2 flex-grow">
//           <ul className={cn("list-none p-0 m-0 flex flex-col", isCollapsed ? "items-center space-y-2" : "space-y-2")}>
//             <NavItem
//               icon={LayoutGrid}
//               label="Voice Lab"
//               href="/voices/ui"
//               isActive={pathname === "/voices/ui"}
//               isCollapsed={isCollapsed}
//             />
//             <NavItem
//               icon={Earth}
//               label="Conversational AI"
//               href="/conversation/ui"
//               isActive={pathname === "/conversation/ui"}
//               isCollapsed={isCollapsed}
//             />
//             <NavItem
//               icon={Settings}
//               label="Settings"
//               href="/conversation/setting"
//               isActive={pathname === "/conversation/setting"}
//               isCollapsed={isCollapsed}
//             />
//             <div className={cn("mt-4", isCollapsed ? "flex justify-center" : "px-3")}>
//               <Link
//                 href="/subscription/ui"
//                 className={cn(
//                   "flex items-center w-full rounded-lg border text-sm font-medium transition-colors",
//                   "hover:bg-gray-100 text-gray-800 border-gray-300 bg-white",
//                   isCollapsed ? "justify-center h-10 w-10" : "px-4 py-2"
//                 )}
//               >
//                 <Zap className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
//                 {!isCollapsed && <span>Upgrade</span>}
//               </Link>
//             </div>
//           </ul>
//         </nav>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;

"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutGrid, Settings, Zap, Bell, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button"; // Assuming you have a Button component


// Interface for a single navigation item
interface NavItemType {
  icon: React.ElementType;
  label: string;
  href: string;
  isUpgrade?: boolean; // Flag to indicate if it's the "Upgrade" button
}

// Interface for props of the main Sidebar component
interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

// ==============================
// CUSTOM ICONS
// ==============================

// Earth icon for "Conversational AI"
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
      <circle cx="10" cy="10" r="7.3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.375 15C11.1458 15 10 8.5 17 9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 16C9.5 16.5 8.5 11 2.56 11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  </div>
);

// Toggle icon for expanding/collapsing the sidebar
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


// ==============================
// NAVIGATION DATA
// ==============================

// All navigation items are now in a single array for consistency.
const navItems: NavItemType[] = [
  { icon: LayoutGrid, label: "Voice Lab", href: "/voices/ui" },
  { icon: Earth, label: "Conversational AI", href: "/conversation/ui" },
  { icon: Settings, label: "Settings", href: "/conversation/setting" },
  { icon: Zap, label: "Subscription", href: "/subscription/ui", isUpgrade: true },
];


// ==============================
// HELPER COMPONENTS
// ==============================

// Reusable component for a single navigation item
const NavItem: React.FC<{ item: NavItemType; isCollapsed: boolean; isActive: boolean }> = ({
  item,
  isCollapsed,
  isActive,
}) => {
  const linkClasses = cn(
    "flex items-center rounded-lg text-sm font-semibold transition-all duration-200",
    "text-gray-800 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700",
    isCollapsed ? "justify-center w-12 h-12" : "px-4 py-2"
  );

  const upgradeButtonClasses = cn(
    "flex items-center w-full rounded-lg border text-sm font-medium transition-colors",
    "hover:bg-gray-100 text-gray-800 border-gray-300 bg-white dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-gray-700",
    isCollapsed ? "justify-center h-10 w-10" : "px-4 py-2"
  );

  const activeClasses = isActive
    ? "bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white"
    : "";

  const isUpgradeButton = item.isUpgrade;

  return (
    <li className={cn(isUpgradeButton && "mt-4", isCollapsed && isUpgradeButton && "flex justify-center")}>
      <Link
        href={item.href}
        className={cn(isUpgradeButton ? upgradeButtonClasses : linkClasses, activeClasses)}
      >
        <item.icon className={cn("h-5 w-5", !isCollapsed && "mr-2")} />
        {!isCollapsed && <span>{item.label}</span>}
      </Link>
    </li>
  );
};


// ==============================
// MAIN COMPONENT
// ==============================

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Determine the current page title for the mobile header
  const currentPage = navItems.find((item) => item.href === pathname);
  const currentTitle = currentPage ? currentPage.label : "IIElevenLabs";

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-white dark:bg-gray-900 z-40">
        <div className="flex items-center ">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 text-gray-800 dark:text-gray-200"
            aria-label="Open Sidebar"
          >
            <CustomToggleIcon className="h-6 w-6" />

          </button>
          {/* Display the current page name */}
          <span className="text-xl font-bold ml-4 text-gray-800 dark:text-white">{currentTitle}</span>
        </div>
        <div className=" flex gap-4.5">
            <div className=" w-8 h-8 " >
              <Button variant="ghost" size="sm" className="border border-gray-400 text-sm rounded-xl cursor-pointer hover:bg-gray-50">
            <Bell className=" w-6 h-6 text-black dark:text-gray-200 " />
          </Button>
            </div>

           <Button variant="ghost" size="sm" className="p-0">
                    <User className="w-6 h-6 text-gray-800 dark:text-gray-200" />
          </Button>
        </div>
      </div>

      {/* Sidebar Overlay on Mobile */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Sidebar */}
          <aside
            className={cn(
              "relative z-50 h-full bg-white dark:bg-gray-900 p-4 w-64 flex flex-col border-r dark:border-gray-800",
              "transition-transform transform-none"
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-xl font-bold text-gray-800 dark:text-white">IIElevenLabs</span>
              <button onClick={() => setIsMobileOpen(false)} aria-label="Close Sidebar">
                <CustomToggleIcon className="rotate-180 text-gray-800 dark:text-gray-200 h-6 w-6" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col space-y-2 flex-grow">
              <ul className="list-none p-0 m-0 flex flex-col space-y-2">
                {navItems.map((item) => (
                  <NavItem
                    key={item.href}
                    item={item}
                    isCollapsed={false}
                    isActive={pathname === item.href}
                  />
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      )}

      {/* Sidebar for Desktop */}
      <aside
        className={cn(
          "hidden md:flex fixed top-0 left-0 h-screen p-3 flex-col bg-white dark:bg-gray-900 border-r dark:border-gray-800 z-40 transition-all duration-300 ease-in-out",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        {/* Brand Area */}
        <div className="flex items-center mb-6 relative">
          {isCollapsed ? (
            <div className="relative group w-full flex items-center justify-center">
              <span className="text-lg font-bold text-gray-800 dark:text-white group-hover:opacity-0 transition-opacity">
                II
              </span>
              <div
                className="absolute opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={toggleSidebar}
                role="button"
                aria-label="Expand Sidebar"
              >
                <CustomToggleIcon className="text-gray-800 dark:text-gray-200 h-5 w-5" />
              </div>
            </div>
          ) : (
            <>
              <span className="text-xl font-bold text-gray-800 dark:text-white flex-grow">IIElevenLabs</span>
              <div
                className="cursor-pointer"
                onClick={toggleSidebar}
                role="button"
                aria-label="Collapse Sidebar"
              >
                <CustomToggleIcon className="h-6 w-6 text-gray-800 dark:text-gray-200 rotate-180" />
              </div>
            </>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav className="flex flex-col space-y-2 flex-grow">
          <ul className={cn("list-none p-0 m-0 flex flex-col", isCollapsed ? "items-center space-y-2" : "space-y-2")}>
            {navItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                isCollapsed={isCollapsed}
                isActive={pathname === item.href}
              />
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
