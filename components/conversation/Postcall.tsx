'use client';
import { CircleCheckBig, Info } from 'lucide-react';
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
            className="fixed inset-0 bg-transparent bg-opacity-100 flex items-center justify-center z-50 p-4"
            style={{ backdropFilter: 'blur(3px)' }} // Add this line for the blur effect
        >
            <div
                role="dialog"
                aria-labelledby="webhook-title"
                aria-describedby="webhook-desc"
                className="bg-white rounded-[30] shadow-xl p-6 w-full max-w-[520] h-110 mx-auto relative"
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
                    <label className="text-sm text-foreground font-medium">Enter a valid display name for the webhook</label>
                    <input
                        className="mt-3 h-9 w-full rounded-[10px] border border-gray-alpha-200 bg-transparent px-3 py-1 text-sm shadow-none transition-colors placeholder:text-subtle focus-ring focus-visible:border-foreground hover:border-gray-alpha-300 focus-visible:ring-[0.5px] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Webhook Name..."
                        type="text"
                    />
                </div>

                {/* Callback URL */}
                <div className="py-2">
                    <label className="text-sm text-foreground font-medium">Enter a valid callback URL</label>
                    <input
                        className="mt-1 h-9 w-full rounded-[10px] border border-gray-alpha-200 bg-transparent px-3 py-1 text-sm shadow-none transition-colors placeholder:text-subtle focus-ring focus-visible:border-foreground hover:border-gray-alpha-300 focus-visible:ring-[0.5px] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="https://..."
                        type="text"
                    />
                </div>

                {/* Auth Method */}
                <div className="flex items-center justify-between gap-3 py-2">
                    <p className="text-sm font-medium text-foreground">Webhook Auth Method</p>
                    <button
                        type="button"
                        className="group/select-trigger w-32 h-9 flex items-center justify-between rounded-[10px] border border-gray-alpha-200 bg-transparent px-3 py-2 text-sm transition-colors hover:border-gray-alpha-300 hover:bg-gray-alpha-50 active:border-gray-alpha-300 active:bg-gray-alpha-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span translate="no" className="pointer-events-none">HMAC</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="lucide lucide-chevron-down h-4 w-4 opacity-50 transition-transform group-hover/select-trigger:opacity-70"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </button>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-500 font-normal">
                    HMAC will generate a shared secret used to sign all webhook payloads. You should verify the <code>"ElevenLabs-Signature"</code> header using this secret.
                </p>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 mt-4">
                    <button
                    onClick={onClose}
                        className="h-9 px-3 cursor-pointer rounded-[10px] border border-gray-alpha-200 bg-background text-sm font-medium text-foreground transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300 active:bg-gray-alpha-50 active:border-gray-alpha-300"
                    >
                        Cancel
                    </button>
                    <button
                        disabled
                        className="h-9 px-3 rounded-[10px] bg-gray-500 text-background text-sm font-medium transition-colors hover:bg-gray-alpha-800 active:bg-gray-alpha-700 disabled:bg-gray-alpha-400 disabled:text-gray-100"
                    >
                        Create
                    </button>
                </div>

                {/* Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute cursor-pointer top-5 right-5 rounded-sm opacity-70 hover:opacity-100 focus-ring"
                    style={{ pointerEvents: 'auto' }}
                    aria-label="Close"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="lucide lucide-x h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M18 6L6 18" />
                        <path d="M6 6l12 12" />
                    </svg>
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
            <div className="relative p-2 bg-[rgba(0,0,0,.02)] rounded-[20px] border border-gray-alpha-100">
                <div className="relative flex gap-2 px-4 py-4 flex-wrap xs:flex-nowrap items-start lg:items-center">
                    <div className="flex-1">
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
                        className="relative inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors duration-75 focus-ring border border-gray-alpha-200 hover:bg-[rgba(0,0,0,.02)] active:bg-gray-alpha-200 text-foreground shadow-none disabled:bg-background disabled:text-gray-300 h-9 px-3 rounded-[10px] bg-gray-100 cursor-pointer"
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