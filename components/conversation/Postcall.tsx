'use client';
import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Dialog, DialogContent } from '../ui/dialog'; // Adjust if needed

const Postcall = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <div className="flex-1 max-w-[750px] mx-auto w-full px-4 pt-2 md:pt-0 lg:pt-0 md:min-w-[420px]">
      <div className="relative mb-8 p-2 bg-[rgba(0,0,0,.02)] rounded-[20px] border border-gray-alpha-100">
        <div className="relative flex gap-2 px-4 py-4 flex-wrap lg:flex-nowrap items-start lg:items-center">
          <div className="grow">
            <p className="text-md text-foreground font-medium">Post-Call Webhook</p>
            {/* <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-500 font-normal">
                Select the webhook that will be called when a conversation ends. Webhooks can be managed in the{' '}
                <span className="text-sm text-black font-normal">
                  <a href="/app/settings/webhooks" target="_blank" rel="noopener noreferrer">
                    settings
                  </a>
                </span>{' '}
                page.
              </p>
              <div className="sm:shrink-0">
                <button
                  type="button"
                  onClick={handleOpenModal}
                  className="inline-flex items-center justify-center text-sm font-medium border border-gray-alpha-200 hover:bg-[rgba(0,0,0,.02)] active:bg-gray-100 text-foreground h-9 px-3 rounded-[10px] bg-white w-full sm:w-auto"
                >
                  Create Webhook
                </button>
              </div>
            </div> */}
<div className="flex items-center justify-between gap-4">
                <p className="text-sm text-gray-500 font-normal">
                  Select the webhook that will be called when a conversation ends. Webhooks can be managed in the{' '}
                <span className="text-sm text-black font-normal">
                  <a href="/app/settings/webhooks" target="_blank" rel="noopener noreferrer">
                    settings
                  </a>
                </span>{' '}
                page.
                </p>
                <button
                  type="button"
                  onClick={handleOpenModal}
                  aria-haspopup="dialog"
                  aria-expanded="false"
                  data-state="closed"
                  className="relative inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors duration-75 focus-ring border border-gray-alpha-200 hover:bg-[rgba(0,0,0,.02)] active:bg-gray-100 text-foreground shadow-none disabled:bg-background disabled:text-gray-300 h-9 px-3 rounded-[10px] bg-white cursor-pointer self-start sm:self-auto"
                >
                  Create Webhook
                </button>
              </div>
          </div>
        </div>
      </div>

      {/* Modal starts here */}
      <Dialog open={isModalOpen} onOpenChange={(open) => !open && handleCloseModal()}>
        <DialogContent className="max-w-[100%] sm:max-w-[500px] p-4 sm:p-6 bg-white border border-gray-200 shadow-xl overflow-y-auto custom-scrollbar-hidden transition ease-in-out max-h-[90vh]">
          <style>{`
        .custom-scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
        .custom-scrollbar-hidden {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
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
              className="mt-3 h-10 w-full rounded-[10px] border border-gray-alpha-200 bg-white px-3 text-sm focus:ring-1 focus:ring-gray-400"
              placeholder="Webhook Name..."
              type="text"
            />
          </div>

          {/* Callback URL */}
          <div className="py-2">
            <label className="text-sm text-foreground font-medium">Enter a valid callback URL</label>
            <input
              className="mt-1 h-10 w-full rounded-[10px] border border-gray-alpha-200 bg-white px-3 text-sm focus:ring-1 focus:ring-gray-400"
              placeholder="https://..."
              type="text"
            />
          </div>

          {/* Auth Method */}
          <div className="flex items-center justify-between gap-3 py-2">
            <p className="text-sm font-medium text-foreground">Webhook Auth Method</p>
            <button
              type="button"
              className="w-32 h-9 flex items-center justify-between rounded-[10px] border border-gray-alpha-200 bg-white px-3 text-sm hover:border-gray-alpha-300 hover:bg-gray-alpha-50"
            >
              <span translate="no">HMAC</span>
              <ChevronDown className="h-4 w-4 text-gray-700" />
            </button>
          </div>

          <p className="text-sm text-gray-500 font-normal mt-2">
            HMAC will generate a shared secret used to sign all webhook payloads. You should verify the <code>"ElevenLabs-Signature"</code> header using this secret.
          </p>

          {/* Footer */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 mt-6">
            <button
              onClick={handleCloseModal}
              className="h-10 px-4 w-full sm:w-auto rounded-[10px] border border-gray-alpha-200 bg-white text-sm font-medium hover:bg-gray-alpha-50 hover:border-gray-alpha-300"
            >
              Cancel
            </button>
            <button
              disabled
              className="h-10 px-4 w-full sm:w-auto rounded-[10px] bg-gray-500 text-white text-sm font-medium disabled:bg-gray-400 disabled:text-gray-100"
            >
              Create
            </button>
          </div>

          {/* Close icon */}
          <button
            type="button"
            onClick={handleCloseModal}
            className="absolute top-5 right-5 opacity-70 hover:opacity-100 focus:outline-none"
            aria-label="Close"
          >
            <X className="h-4 w-4 cursor-pointer text-gray-500" />
          </button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Postcall;
