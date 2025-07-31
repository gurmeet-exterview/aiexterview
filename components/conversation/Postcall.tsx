'use client';
import { ChevronDown, CircleCheckBig, Info, X } from 'lucide-react';
import React, { useState } from 'react';

// ---
interface WebhookModalProps {
    isOpen: boolean;
    onClose: () => void;
}
// ---

// Modal Component
const WebhookModal = ({ isOpen, onClose }: WebhookModalProps) => {
    if (!isOpen) return null;

    return (
        <div
  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
>
  <div
    role="dialog"
    aria-labelledby="webhook-title"
    aria-describedby="webhook-desc"
    className="bg-white rounded-[30px] shadow-xl p-6 w-full max-w-md sm:max-w-lg h-auto max-h-[90vh] overflow-y-auto relative"
    tabIndex={-1}
  >
    {/* Header */}
    <div className="flex flex-col space-y-1.5 text-center sm:text-left">
      <h2 id="webhook-title" className="text-lg font-semibold leading-6 tracking-tight">
        Create a Webhook
      </h2>
      <p id="webhook-desc" className="text-sm text-gray-500">
        Please enter the webhook callback URL, name, and configure the authentication method. Once created, these details cannot be changed.
      </p>
    </div>

    {/* Webhook Name */}
    <div className="py-2">
      <label className="text-sm text-foreground font-medium">
        Enter a valid display name for the webhook
      </label>
      <input
        className="mt-3 h-10 w-full rounded-[10px] border border-gray-alpha-200 bg-white px-3 text-sm shadow-none transition-colors placeholder:text-subtle focus:ring-1 focus:ring-gray-400"
        placeholder="Webhook Name..."
        type="text"
      />
    </div>

    {/* Callback URL */}
    <div className="py-2">
      <label className="text-sm text-foreground font-medium">Enter a valid callback URL</label>
      <input
        className="mt-1 h-10 w-full rounded-[10px] border border-gray-alpha-200 bg-white px-3 text-sm shadow-none transition-colors placeholder:text-subtle focus:ring-1 focus:ring-gray-400"
        placeholder="https://..."
        type="text"
      />
    </div>

    {/* Auth Method */}
    <div className="flex items-center justify-between gap-3 py-2">
      <p className="text-sm font-medium text-foreground">Webhook Auth Method</p>
      <button
        type="button"
        className="group/select-trigger w-32 h-9 flex items-center justify-between rounded-[10px] border border-gray-alpha-200 bg-white px-3 text-sm transition-colors hover:border-gray-alpha-300 hover:bg-gray-alpha-50"
      >
        <span translate="no" className="pointer-events-none">HMAC</span>
        
        <ChevronDown className='h-4 w-4 text-gray-700'></ChevronDown>
      </button>
    </div>

    {/* Description */}
    <p className="text-sm text-gray-500 font-normal mt-2">
      HMAC will generate a shared secret used to sign all webhook payloads. You should verify the <code>"ElevenLabs-Signature"</code> header using this secret.
    </p>

    {/* Footer Actions */}
    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 mt-6">
      <button
        onClick={onClose}
        className="h-10 px-4 w-full sm:w-auto rounded-[10px] border border-gray-alpha-200 bg-white text-sm font-medium text-foreground transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300"
      >
        Cancel
      </button>
      <button
        disabled
        className="h-10 px-4 w-full sm:w-auto rounded-[10px] bg-gray-500 text-white text-sm font-medium transition-colors disabled:bg-gray-400 disabled:text-gray-100"
      >
        Create
      </button>
    </div>

    {/* Close Button */}
    <button
      type="button"
      onClick={onClose}
      className="absolute cursor-pointer top-5 right-5 opacity-70 hover:opacity-100 focus:outline-none"
      aria-label="Close"
    >
      <X className='h-4 w-4 text-gray-500'></X>
    </button>
  </div>
</div>

    );
};

// Main Content Component
const Postcall = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="flex-1 max-w-[750px] mx-auto w-full px-4 pt-2 md:pt-0 lg:pt-0 md:min-w-[420px]">

            <div className="relative mb-8 rgba(0,0,0,.02)] rounded-[20px] border border-gray-alpha-100">
          <div className="relative flex gap-2 px-4 py-4 flex-wrap lg:flex-nowrap items-start lg:items-center">
            <div className="grow">
              <p className="text-md text-foreground font-medium">Post-Call Webhook</p>
                        <p className="text-sm text-subtle font-normal">
                            Select the webhook that will be called when a conversation ends. Webhooks can be managed in the{' '}
                            <span className="text-sm text-foreground font-normal">
                                <a href="/app/settings/webhooks" target="_blank">
                                    settings
                                </a>
                            </span>{' '}
                            page.
                        </p>
            </div>
            <button
              type="button"
              onClick={handleOpenModal}
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="radix-:r49:"
              data-state="closed"
              className="relative inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors duration-75 focus-ring border border-gray-alpha-200 hover:bg-[rgba(0,0,0,.02)] active:bg-gray-100 text-foreground shadow-none disabled:bg-background disabled:text-gray-300 h-9 px-3 rounded-[10px] bg-gray-100 cursor-pointer"
            >
              Create Webhook
            </button>
          </div>
        </div>
        
            

            <WebhookModal isOpen={isModalOpen} onClose={handleCloseModal} />
        </div>
    );
};

export default Postcall;