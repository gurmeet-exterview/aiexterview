// src/components/ui/MobileHeader.tsx
import React, { Dispatch, SetStateAction } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button"; // Assuming you have a Button component

interface MobileHeaderProps {
  setIsCollapsed: Dispatch<SetStateAction<boolean>>;
}

export default function MobileHeader({ setIsCollapsed }: MobileHeaderProps) {
  return (
    <div className="flex justify-between items-center px-4 py-3 bg-white border-b border-gray-200 md:hidden sticky top-0 z-30">
      {/* Your Logo */}
      <div className="text-xl font-bold">IIElevenLabs</div>

      {/* Hamburger Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsCollapsed(false)} // Open sidebar when clicked
        className="h-9 w-9"
      >
        <Menu className="h-5 w-5" />
      </Button>
    </div>
  );
}