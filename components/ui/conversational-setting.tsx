'use client';
import Postcall from '@/components/conversation/Postcall';
import SettingComponent from '@/components/conversation/setting';
import Workspace from '@/components/conversation/Workspace';
import { CircleCheckBig, Info } from 'lucide-react';
import React, { useState } from 'react';


interface ConversationSettingProps {
  isCollapsedSidebar?: boolean;
  sidebarWidth: string;
  alertHeight: string;
}

// Main App Component
const ConversationSetting = ({}:ConversationSettingProps) => { // Renamed 'setting' to 'Setting' for conventional React component naming
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // State for sidebar visibility

  return (
    <div className="flex flex-col min-h-screen bg-white font-inter">
      {/* Notification Bar */}
      <NotificationBar />

     
    </div>
  );
};

// Notification Bar Component
const NotificationBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <>
    {/* <div className=" text-center bg-gray-50 border-b border-gray-600 text-gray-700 font-semibold px-4 py-0  flex items-center justify-center  shadow-sm">
      <div className="flex items-center">
        <Info className="h-4 w-4 text-black-600 mr-3 flex-shrink-0" />
        <span className="font-small text-sm text-center">[Action Needed] Tools have migrated.<a className='underline cursor-pointer'> Look what's changing when creating agents via API</a></span>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="ml-4 text-[12px] border-gray-300 bg-white text-gray-700 hover:bg-gray-50 font-semibold py-1 px-3 m-2 rounded-md transition duration-200 ease-in-out shadow-sm"
      >
        Acknowledge
      </button>
    </div> */}
  <SettingComponent  />
  <Workspace />
  <Postcall />
  </>
  );
};


export default ConversationSetting;