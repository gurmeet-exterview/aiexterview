// pages/main-layout.tsx (or pages/UI.tsx)
"use client";

import { useState, useEffect, JSX } from "react";
import Sub from "@/components/ui/subscription";
import Sidebar from "@/components/ui/CollSide";

export default function MainLayout(): JSX.Element {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed(prev => !prev);
    };

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsCollapsed(true);
            } else {
                setIsCollapsed(false);
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="flex min-h-screen"> 
            {/* Sidebar component */}
            <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

            {/* This div represents your main content area that shifts with the sidebar */}
           <div
    className={`flex flex-col flex-1  transition-all duration-300
                ${isCollapsed ? "ml-16" : "ml-64"}
                overflow-y-auto`} 
>
                {/* Sub component */}
                <Sub
                    isCollapsed={isCollapsed}
                />
            </div>
        </div>
    );
}