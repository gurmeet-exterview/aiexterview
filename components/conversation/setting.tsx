'use client';
import { ChevronDown, CircleCheckBig, Info, Lock, X } from 'lucide-react';
import React, { useState } from 'react';

// --- Type Definitions ---
interface MainContentProps {
  onAddWebhookClick: () => void;
}

interface SidebarProps {
  onClose: () => void;
}

interface AddWebhookProps {
  onClose: () => void; // Add onClose prop for AddWebhook component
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
    <div className="flex flex-col mb-6 font-inter bg-white">


      <div className="flex flex-1">
        {/* Main Content Area */}
        <MainContent onAddWebhookClick={() => setIsSidebarOpen(true)} />

        {/* Right Sidebar (Conditional Rendering) */}
        {isSidebarOpen && <Sidebar onClose={() => setIsSidebarOpen(false)} />}
      </div>
    </div>
  );
};

// --- Main Content Component ---
const MainContent = ({ onAddWebhookClick }: MainContentProps) => {
  return (
    <div className="flex-1 max-w-[750px] mx-auto w-full px-4 pt-2 md:pt-6 lg:pt-2 md:min-w-[420px]">
      <div className="flex items-center gap-2">
        <p className="text-lg text-foreground font-semibold">Conversational AI Settings</p>
        <div className="hstack gap-1 items-center">
          <div className="relative">
            <div className="opacity-0 absolute center inset-0 transition-opacity duration-200">
              <div className="chakra-spinner text-subtle transition-color duration-200 css-l16xks">
                <span className="css-8b45rq">Loading...</span>
              </div>
            </div>
            <CircleCheckBig className="w-[18px] h-[18px] opacity-50 transition-all duration-200 text-gray-500" />
          </div>
          <p className="text-xs text-foreground font-normal opacity-0 delay-1000 transition-opacity duration-200">
            <span className="text-subtle transition-color duration-200">Saved</span>
          </p>
        </div>
      </div>
      <p className="text-sm text-gray-500 font-normal">Configure workspace-wide settings for Conversational AI</p>
      <div className="border-b my-6"></div>
      <div className="space-y-4">
        <div className="relative p-2 bg-[rgba(0,0,0,.02)] rounded-[20px] border border-gray-alpha-100">
          <div className="relative flex gap-2 px-4 py-4 flex-wrap lg:flex-nowrap items-start lg:items-center">
            <div className="grow">
              <p className="text-md text-foreground font-medium">Conversation Initiation Client Data Webhook</p>
              <p className="text-sm text-gray-500 font-normal">Configure the webhook that will be called when a new <span className="text-sm text-black font-normal">Twilio phone call or SIP trunk call </span>conversation begins.</p>
            </div>
            <button
              type="button"
              onClick={onAddWebhookClick}
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="radix-:r49:"
              data-state="closed"
              className="relative inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors duration-75 focus-ring border border-gray-alpha-200 hover:bg-[rgba(0,0,0,.02)] active:bg-white text-foreground shadow-none disabled:bg-background disabled:text-gray-300 h-9 px-3 rounded-[10px] bg-white cursor-pointer"
            >
              Add webhook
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
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
      {/* Sidebar panel */}
      <div className="h-full w-full sm:w-[30%] bg-white border-l border-gray-200 p-4 shadow-lg">
        <AddWebhook onClose={onClose} />
      </div>
    </div>
  );
};

// --- AddWebhook Component (New/Modified) ---
// This component now contains the actual content of the sidebar, including the close button.
const AddWebhook = ({ onClose }: AddWebhookProps) => {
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
  className="fixed inset-y-0 right-0 z-50 h-full w-full max-w-[600px] sm:max-w-sm bg-white p-6 
    overflow-y-auto custom-scrollbar-hidden transition ease-in-out
    data-[state=open] 
    :animate-in data-[state=open]:duration-400 
    data-[state=closed]:animate-out data-[state=closed]:duration-300 
    data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right"
>
   <style>{`
        .custom-scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
        .custom-scrollbar-hidden {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>

      <div className="stack h-full">
        {/* Header */}
        <div className="flex flex-col space-y-1 text-center sm:text-left">
          <h2 id="radix-:r63:" className="text-lg font-medium text-foreground hstack items-center gap-3">
            <div className="shrink-0 border border-gray-alpha-200 h-9 w-9 flex items-center justify-center rounded-lg shadow-xs">

              <Lock className='h-4 w-4 text-gray-500'></Lock>
            </div>
            Add webhook
          </h2>
        </div>

        {/* Description */}
        <div className="stack gap-4 py-8">
          <p className="text-sm text-gray-400 font-normal">
            Add a webhook to retrieve conversation_initiation_client_data when a{' '}
            <span className="text-sm text-black font-normal">Twilio call</span> is initiated. Response format must
            be a valid{' '}
            <a
              href=""
              target="_blank"
              rel="noopener"
              className="text-sm text-black font-normal"
            >
              conversation_initiation_client_data
            </a>{' '}
            event.
          </p>
          {/* Method & URL */}
          <div className="hstack gap-2 mt-6 mb-4">
            <div className="w-24 shrink-0">
              <label className="text-sm text-foreground font-medium block mb-1">Method</label>
              <button
                type="button"
                role="combobox"
                aria-controls="radix-:r6a:"
                aria-expanded="false"
                aria-autocomplete="none"
                dir="ltr"
                data-state="closed"
                className="group/select-trigger !h-10 flex h-9 w-full items-center justify-between rounded-[10px] border border-gray-alpha-200 bg-transparent px-3 py-2 text-sm shadow-none transition-colors duration-75 hover:border-gray-alpha-300 hover:bg-gray-alpha-50 active:border-gray-alpha-300 active:bg-gray-alpha-50"
              >
                <span className='text-gray-400' translate="no">POST</span>
                <div
                  className="rotate-0 transition-transform duration-50 group-hover/select-trigger:opacity-70 group-radix-state-open/select-trigger:rotate-180 group-radix-state-open/select-trigger:opacity-70 h-4 w-4 items-center justify-center opacity-50"
                  aria-hidden="true"
                >

                  <ChevronDown className='h-4 w-4 text-gray-700'></ChevronDown>
                </div>
              </button>
            </div>

            <div className="w-full">
              <label className="text-sm text-foreground font-medium mb-1 block">URL</label>
              <input
                className="h-10 w-full rounded-lg border border-subtle bg-background px-3 py-0 text-md sm:text-sm focus:border-gray-900 focus:ring-gray-900"
                aria-label="URL"
                type="text"
                name="conversation_initiation_client_data_webhook.url"
              />
            </div>
          </div>

          {/* Headers Section */}
          <div className="relative  rounded-[20px] border border-gray-alpha-100 bg-[rgba(0,0,0,.02)]">
            <div className="relative flex flex-wrap items-center px-5 xs:flex-nowrap">
                <p className="text-md text-foreground font-medium pt-4">Headers</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500 font-normal">
                    Define headers that will be sent with the request
                  </p>
                  <button
                    type="button"
                    onClick={addHeaderField}
                    className="ms-auto cursor-pointer inline-flex h-9 w-40 ml-4 items-center justify-center rounded-[10px] border border-gray-alpha-200 bg-background px-3 font-medium text-foreground transition-colors duration-75 hover:border-gray-alpha-300 hover:bg-[rgba(0,0,0,.02)] active:border-gray-alpha-300 active:bg-gray-100 self-start sm:self-auto "
                  >
                    Add header
                  </button>
                </div>
            </div>
            <div className="stack gap-2">
              <div className="stack gap-2 p-4">
                {/* Dynamic header fields */}
                {headers.map((header, index) => (
                  <div className="relative bg-white p-6 flex flex-col rounded-[12px] bg-background border border-gray-alpha-200 shadow-xs">
                    <div className="stack gap-4">

                      {/* Type and Name Inputs */}
                      <div className="w-full">
                        <div className="hstack gap-2 flex-wrap">

                          {/* Type Dropdown */}
                          <div className="min-w-[100px] shrink-0 grow">
                            <label className="text-sm text-foreground font-medium block mb-1">Type</label>
                            <button
                              type="button"
                              role="combobox"
                              aria-controls="radix-:rdt:"
                              aria-expanded="false"
                              aria-autocomplete="none"
                              dir="ltr"
                              data-state="closed"
                              className="group/select-trigger !h-10 flex h-9 w-full items-center justify-between gap-0.5 rounded-[10px] border border-gray-alpha-200 bg-transparent pl-3 pr-2 py-2 text-sm shadow-none transition-colors duration-75 hover:border-gray-alpha-300 hover:bg-gray-alpha-50 active:border-gray-alpha-300 active:bg-gray-alpha-50 placeholder:text-muted-foreground focus-ring disabled:cursor-not-allowed disabled:border-gray-alpha-200 disabled:opacity-50"
                            >
                              <span translate="no" style={{ pointerEvents: 'none' }}>Secret</span>
                              <div
                                className="rotate-0 transition-transform duration-50 group-hover/select-trigger:opacity-70 group-radix-state-open/select-trigger:rotate-180 group-radix-state-open/select-trigger:opacity-70 h-4 w-4 items-center justify-center opacity-50"
                                aria-hidden="true"
                              >

                                <ChevronDown className=' h-4 w-4 text-gray-700'></ChevronDown>
                              </div>
                            </button>
                          </div>

                          {/* Name Input */}
                          <div className="w-full !w-auto min-w-[280px] shrink-0 grow-[10]">
                            <label className="text-sm text-foreground font-medium mb-1 block">Name</label>
                            <input
                              className="h-10 w-full rounded-lg border border-subtle bg-background px-3 py-0 text-md sm:text-sm focus:border-gray-900 focus:ring-gray-900"
                              aria-label="Name"
                              type="text"
                              name="conversation_initiation_client_data_webhook.request_headers.0.name"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Secret Button */}
                      <div className="w-full">
                        <label className="text-sm text-foreground font-medium mb-1 block">Secret</label>
                        <button
                          type="button"
                          className="inline-flex h-10 w-full items-center justify-center rounded-[10px] border border-gray-alpha-200 bg-background px-3 text-sm font-medium text-foreground transition-colors duration-75 hover:border-gray-alpha-300 hover:bg-gray-alpha-50 active:border-gray-alpha-300 active:bg-gray-alpha-50"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-circle-plus w-[18px] h-[18px] text-[inherit] opacity-100 -ml-[3px] mr-[6px]"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M8 12h8"></path>
                            <path d="M12 8v8"></path>
                          </svg>
                          Add new secret
                        </button>
                      </div>

                      {/* Delete Button */}
                      <div className='text-right mt-4'>
                        <button
                          type="button"
                          onClick={() => removeHeaderField(header.id)}
                          className="ml-auto cursor-pointer inline-flex h-9 items-center justify-center rounded-[10px] border border-gray-alpha-200 bg-background px-3 text-sm font-medium text-foreground transition-colors duration-75 hover:border-gray-alpha-300 hover:bg-gray-alpha-50 active:border-gray-alpha-300 active:bg-gray-alpha-50"
                        >
                          Delete
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-10 flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
          <button
            type="button"
            className="inline-flex h-9 mb-8 items-center justify-center rounded-[10px] border border-gray-alpha-200 bg-background px-3 text-sm font-medium text-foreground transition-colors duration-75 hover:border-gray-alpha-300 hover:bg-gray-alpha-50 active:border-gray-alpha-300 active:bg-gray-alpha-50"
          >
            Cancel
          </button>
          <button
            type="button"
            className="inline-flex h-9  items-center justify-center rounded-xl bg-black text-white px-3 text-sm font-medium transition-colors duration-75 hover:bg-gray-alpha-800 active:bg-gray-alpha-700"
          >
            Add webhook
          </button>
        </div>
      </div>

      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute cursor-pointer right-5 top-8 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        <X className='h-4 w-4 text-gray-500'></X>
        <span className="sr-only">Close</span>
      </button>
    </div>

  );
};

export default SettingComponent;
