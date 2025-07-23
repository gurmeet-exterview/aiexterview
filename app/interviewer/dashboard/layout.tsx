'use client';

import dynamic from "next/dynamic";
const RockstarSidebar = dynamic(() => import("@/components/interviewer/interviewer-sidebar").then(mod => mod.RockstarSidebar), {
  // ssr: false,
});
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import * as React from "react";
export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <SidebarProvider defaultOpen={true}>
      <RockstarSidebar />
      <SidebarInset className="flex flex-col bg-[#FAFAFA] h-screen overflow-hidden">
        <div className="mx-[var(--sidebar-width)] pl-5 origin-top-left w-full h-full overflow-hidden">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
//     <SidebarProvider defaultOpen={true}>
//   <div className="flex min-h-screen w-full">
//     <RockstarSidebar />
//     <SidebarInset className="flex flex-col bg-[#FAFAFA] flex-grow overflow-auto">
//       <div className="pl-5 origin-top-left w-full h-full">
//         {children}
//       </div>
//     </SidebarInset>
//   </div>
// </SidebarProvider>

  );
}
