'use client';
import { CircleCheckBig, Info, Lock, X } from 'lucide-react';
import React, { useState } from 'react';

// --- Type Definitions ---
interface MainContentProps {
  onAddSecretClick: () => void;
}

interface SidebarProps {
  onClose: () => void;
}

interface AddSecretProps {
  onClose: () => void; // Add onClose prop for AddSecret component
}
interface HeaderField {
  id: string;
  key: string;
  value: string;
}

// --- Main App Component ---
const SettingComponent = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col mb-6 bg-white font-inter">


      <div className="flex flex-1">
        {/* Main Content Area */}
        <MainContent onAddSecretClick={() => setIsSidebarOpen(true)} />

        {/* Right Sidebar (Conditional Rendering) */}
        {isSidebarOpen && <Sidebar onClose={() => setIsSidebarOpen(false)} />}
      </div>
    </div>
  );
};

// --- Main Content Component ---
const MainContent = ({ onAddSecretClick }: MainContentProps) => {
  return (
    <div className="flex-1 max-w-[750px] mx-auto w-full px-4 pt-2 md:pt-6 lg:pt-2 md:min-w-[420px]">
      <div className="space-y-4">
        <div className="relative p-2 bg-[rgba(0,0,0,.02)] rounded-[20px] border border-gray-alpha-100">
          <div className="relative flex gap-2 px-4 py-4 flex-wrap lg:flex-nowrap items-start lg:items-center">
            <div className="grow">
              <p className="text-md text-foreground font-medium">Workspace Secrets</p>
              <p className="text-sm text-subtle font-normal">Create and manage secure secrets that can be accessed across your workspace.</p>
            </div>
            <button
              type="button"
              onClick={onAddSecretClick}
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="radix-:r49:"
              data-state="closed"
              className="relative inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors duration-75 focus-ring border border-gray-alpha-200 hover:bg-[rgba(0,0,0,.02)] active:bg-gray-100 text-foreground shadow-none disabled:bg-background disabled:text-gray-300 h-9 px-3 rounded-[10px] bg-gray-100 cursor-pointer"
            >
              Add Secret
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

// --- Sidebar Component ---
const Sidebar = ({ onClose }: SidebarProps) => {
  return (
    <div className="absolute inset-y-0 right-0 w-[30%] bg-white border-l border-gray-200 p-4 shadow-lg z-50">
      {/* Pass the onClose prop to the AddSecret component */}
      <AddSecret onClose={onClose} />
    </div>
  );
};

// --- AddSecret Component (New/Modified) ---
// This component now contains the actual content of the sidebar, including the close button.
const AddSecret = ({ onClose }: AddSecretProps) => {
  const [headers, setHeaders] = useState<HeaderField[]>([]);

  const addHeaderField = () => {
    setHeaders([...headers, { id: crypto.randomUUID(), key: '', value: '' }]);
  };

  const updateHeaderField = (id: string, field: 'key' | 'value', value: string) => {
    setHeaders(headers.map(header =>
      header.id === id ? { ...header, [field]: value } : header
    ));
  };

  const removeHeaderField = (id: string) => {
    setHeaders(headers.filter(header => header.id !== id));
  };

  return (
    <div
      role="dialog"
      id="radix-:r62:"
      aria-describedby="radix-:r64:"
      aria-labelledby="radix-:r63:"
      data-state="open"
      className="fixed inset-y-0 right-0 z-50 h-full w-full max-w-md sm:max-w-sm bg-white p-6 overflow-y-auto transition ease-in-out 
    data-[state=open]:animate-in data-[state=open]:duration-400 
    data-[state=closed]:animate-out data-[state=closed]:duration-300 
    data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right"
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex flex-col space-y-2 text-center sm:text-left">
          <h2 id="radix-:r63:" className="text-lg font-medium text-foreground flex items-center gap-3">
            <div className="shrink-0 border border-gray-alpha-200 h-9 w-9 flex items-center justify-center rounded-lg shadow-xs">

              <Lock className='h-5 w-5 text-gray-500'></Lock>
            </div>
            Add Secret
          </h2>
        </div>

        {/* Description */}
        <div className="flex flex-col grow gap-4 py-8">
          <p className="text-sm text-gray-500 font-normal">
            Securely store a value that can be used by the tools. Once added the value cannot be retrieved.
          </p>

          {/* Name Field */}
          <div className="w-full mt-4 mb-4">
            <label className="text-sm text-foreground font-medium mb-1 block">Name</label>
            <input
              className="h-10 w-full rounded-lg border border-subtle bg-background px-3 py-0 text-md sm:text-sm focus:border-gray-900 focus:ring-gray-900"
              aria-label="Name"
              type="text"
              name="name"
            />
          </div>

          {/* Value Textarea */}
          <div className="w-full flex flex-col grow">
            <label className="text-sm text-foreground font-medium mb-1 block">Value</label>
            <textarea
              className="flex grow min-h-[150px] w-full resize-none rounded-md border border-subtle bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground transition duration-100 focus-visible:border-foreground focus-visible:ring-[0.5px] focus-visible:ring-offset-0 focus-ring disabled:cursor-not-allowed disabled:opacity-50"
            ></textarea>
          </div>
        </div>
        {/* Footer Actions */}
<div className="mt-auto flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-2 sm:justify-end">
  <button
    type="button"
    className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-[10px] bg-black px-4 text-sm font-medium text-white transition-colors duration-75 hover:bg-gray-900 active:bg-gray-alpha-700"
  >
    Add Secret
  </button>
  <button
    type="button"
    onClick={() => onClose()}
    className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-[10px] border border-gray-alpha-200 bg-background px-4 text-sm font-medium text-foreground transition-colors duration-75 hover:border-gray-alpha-300 hover:bg-gray-alpha-50 active:border-gray-alpha-300 active:bg-gray-alpha-50"
  >
    Cancel
  </button>
</div>


      </div>

      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute cursor-pointer right-5 top-8 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        <X className='h-4 w-4 text-gray-500' ></X>
        <span className="sr-only">Close</span>
      </button>
    </div>

  );
};

export default SettingComponent;
