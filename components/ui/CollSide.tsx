
// src/components/Sidebar.tsx
"use client";

import React from "react";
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

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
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
