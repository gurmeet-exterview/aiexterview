"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
    AudioLines,
    LoaderCircle,
    FileUp,
    ArrowDownNarrowWide,
    Search,
    ListFilter,
    ChevronDown,
    MessageCircle,
    X,
    Lock,
    Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Custom icon for the document upload, keeping it consistent with Lucide icons
const DocumentUploadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M12 17v-6" />
        <path d="M9.5 14.5l2.5-2.5 2.5 2.5" />
    </svg>
);

// Custom orb icon for the "Create or Clone" button
const OrbIcon = () => (
    <img
        className="w-4 h-4"
        src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75"
        alt="orb icon"
    />
);
 interface VoiceManagementProps {
    isMobileOpen:boolean;
 }
const VoiceManagement: React.FC<VoiceManagementProps> = ({isMobileOpen}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="w-full px-4 md:px-6 py-6 md:py-8">
            {/* --- Navigation --- */}
            <nav className="mb-4">
                {/* Desktop Navigation Tabs */}
                <div className="hidden md:flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-gray-700">
                        {/* Tab with Icon */}
                        <div className="flex items-center gap-1 hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
                            <AudioLines className="w-5 h-5" />
                            <span className="text-sm font-medium">Explore</span>
                        </div>
                        {/* Other Tabs */}
                        <div className="text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">My Voices</div>
                        <div className="text-sm md:text-base text-gray-700 font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">Default Voices</div>
                        <div className="flex items-center gap-1 text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
                            <span>Collections</span>
                            <ChevronDown className="w-4 h-4" />
                        </div>
                    </div>
                    {/* Status and Feedback */}
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <LoaderCircle className="w-5 h-5 animate-spin" />
                            <span className="hidden sm:inline">1 / 3 slots used</span>
                        </div>
                        <Button variant="outline" size="sm" className="border-gray-300 text-sm">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Feedback
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation Tabs (currently one button) */}
                <div className="md:hidden w-full mb-4">
                    <Button className="w-full gap-x-2 bg-black text-white font-medium py-2 rounded-2xl text-sm hover:bg-gray-800">
                        <AudioLines className="w-5 h-5" />
                        <span>Explore</span>
                    </Button>
                </div>
            </nav>

            {/* --- Search and Filters --- */}
            <div className="mb-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-2 w-full">
                    {/* Search Input */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                            placeholder="Search library Voices..."
                            className="pl-10 pr-4 h-10 rounded-xl md:rounded-lg w-full placeholder:text-gray-500"
                        />
                    </div>

                    {/* Mobile Filter Buttons */}
                    <div className="flex items-center gap-2 md:hidden">
                        <Button variant="outline" size="icon" className="h-10 w-10 border-gray-300 rounded-lg">
                            <ArrowDownNarrowWide className="w-4 h-4 text-gray-400" />
                        </Button>
                        <Button variant="outline" size="icon" className="h-10 w-10 border-gray-300 rounded-lg">
                            <ListFilter className="w-4 h-4" />
                        </Button>
                    </div>

                    {/* Desktop Filter Buttons */}
                    <div className="hidden md:flex items-center gap-2">
                        {/* The FileUp icon seems to be part of the search bar design in the original, but it's often a separate button, so let's add it as a clear button here for better UX. */}
                        <Button variant="outline" size="sm" className="border-gray-300">
                            <ArrowDownNarrowWide className="w-4 h-4 mr-1" />
                            Latest
                        </Button>
                        <Button variant="outline" size="sm" className="border-gray-300">
                            <ListFilter className="w-4 h-4 mr-1" />
                            Filters
                        </Button>
                    </div>
                </div>
                {/* Desktop "Create Voice" button */}
                <div className="hidden md:block">
                    <Button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full cursor-pointer text-md bg-gradient-to-r from-blue-600 to-gray-900 text-white rounded-xl px-8 py-2 hover:from-blue-500 hover:to-gray-800 flex items-center gap-2 md:w-auto"
                    >
                        <OrbIcon />
                        Create or Clone a Voice
                    </Button>
                </div>
            </div>

            {/* --- Main Content (Voice List) --- */}
            <main>
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Trending Voices</h1>
                <div className="grid grid-cols-1 gap-4">
                    {/* Placeholder Voice Item */}
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#E0FFE0] text-[#006400] overflow-hidden">
                                <span className="font-semibold text-xs">Voir</span>
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-gray-900">hghg</h3>
                                <p className="text-sm text-gray-600">A deep, booming male voice of a massive...</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-play">
                                    <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ellipsis">
                                    <circle cx="12" cy="12" r="1" />
                                    <circle cx="19" cy="12" r="1" />
                                    <circle cx="5" cy="12" r="1" />
                                </svg>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Mobile fixed bottom button */}
            {!isMobileOpen && (
                <div className="md:hidden fixed bottom-5 left-0 right-0 flex justify-center px-4 z-50 ">
                    <Button
                        onClick={() => setIsModalOpen(true)}
                        className="text-xs cursor-pointer py-2 px-3 bg-gradient-to-r from-blue-600 to-gray-900 text-white rounded-xl hover:from-blue-500 hover:to-gray-800 flex items-center gap-2 shadow-md"
                    >
                        <img
                            className="w-4 h-4"
                            src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75"
                            alt="icon"
                        />
                        Create or Clone a Voice
                    </Button>
                </div>
            )}



            {/* --- Modal Dialog --- */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="w-full max-h-full overflow-y-auto  bg-white p-0 custom-scrollbar-hidden transition ease-in-out sm:max-w-xl md:max-h-full ">
                    <style>{`
        .custom-scrollbar-hidden::-webkit-scrollbar {
          display: none;
        }
        .custom-scrollbar-hidden {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
                    <DialogHeader className="p-4 border-b flex flex-row items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                                {/* Voice Icon */}
                                <svg viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-800">
                                    <path d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M16.603 6.786a9.078 9.078 0 100 15.56" stroke="currentColor" strokeWidth="2.1875" strokeLinecap="round" strokeDasharray="0 4.68" />
                                </svg>
                            </div>
                            <DialogTitle className="text-lg font-bold text-gray-900">Add a new voice</DialogTitle>
                        </div>
                        <Button className="cursor-pointer" variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                            <X className="w-4 h-4 text-gray-500" />
                        </Button>
                    </DialogHeader>

                    <div className="p-4 space-y-4">
                        {/* Voice Design Card */}
                        <div className="border border-red-200 rounded-xl p-4 bg-red-50/30">
                            <div className="flex items-start space-x-3">
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-2">
                                            {/* Design Icon */}
                                            <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                                                <path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5625" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34" />
                                                <path d="M9.501 7a.5.5 0 01.5-.5h3.25a.5.5 0 010 1h-3.25a.5.5 0 01-.5-.5zM10 8.5a.5.5 0 000 1h1.501a.5.5 0 000-1H10zM17.276 7a1 1 0 00-1.415 0l-4.214 4.214a.5.5 0 00-.146.354V13.5a.5.5 0 00.5.5h1.932a.5.5 0 00.354-.146l4.214-4.214a1 1 0 000-1.415L17.276 7z" fill="currentColor" />
                                            </svg>
                                            <span className="font-medium text-gray-900">Voice Design</span>
                                        </div>
                                        <div className="flex items-center gap-1 bg-gray-100 text-gray-800 font-semibold text-xs px-2 py-1 rounded-2xl">
                                            New for
                                            <div className="bg-gray-100 text-black px-2 py-0.5 ml-0.5 rounded-full text-[9px] font-bold">V3</div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-2">Design an entirely new voice from a text prompt.</p>
                                    <div className="flex bg-gray-100 text-gray-900 font-semibold text-xs px-3 py-1 rounded-2xl w-fit">
                                        Less than a minute
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Instant Voice Clone Option */}
                        <div className="w-full border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
                            <div className="p-4">
                                <div className="flex items-center space-x-2 mb-1">
                                    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-400">
                                        <path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34" />
                                        <path d="M15 5.2c0-.741-.961-1.033-1.373-.415l-4.033 6.049A.75.75 0 0010.218 12h2.783v2.8c0 .741.962 1.033 1.374.415l4.033-6.049A.75.75 0 0017.784 8H15V5.2z" fill="currentColor" />
                                    </svg>
                                    <span className="font-medium text-gray-600">Instant Voice Clone</span>
                                </div>
                                <p className="text-gray-500 text-sm mb-3">Clone your voice with only 10 seconds of audio.</p>
                                <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
                                    2 minutes
                                </span>
                            </div>
                            <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
                                <Lock className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">You need to be on at least the Starter plan to use Instant Voice Cloning</span>
                                <Button size="sm" className="ml-auto text-sm px-4 py-1 bg-white border border-gray-200 rounded-lg font-semibold hover:bg-gray-100">
                                    Subscribe
                                </Button>
                            </div>
                        </div>

                        {/* Professional Voice Clone Option */}
                        <div className="w-full border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
                            <div className="p-4">
                                <div className="flex items-center space-x-2 mb-1">
                                    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500">
                                        <path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5625" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34" />
                                        <path fillRule="evenodd" clipRule="evenodd" d="M13.234 5.35a1.015 1.015 0 011.532 0l.68.781a.015.015 0 00.013.005l1.023-.162a1.015 1.015 0 011.174.985l.018 1.035c0 .005.003.01.007.013l.888.533c.529.318.654 1.03.266 1.51l-.652.804a.015.015 0 00-.002.014l.337.98c.201.583-.16 1.21-.766 1.327l-1.017.197a.015.015 0 00-.011.01l-.371.966c-.22.576-.9.824-1.44.524l-.906-.502a.015.015 0 00-.014 0l-.906.502c-.54.3-1.22.052-1.44-.524l-.37-.966a.015.015 0 00-.012-.01l-1.017-.197a1.015 1.015 0 01-.766-1.328l.337-.979a.015.015 0 00-.002-.014l-.652-.805a1.015 1.015 0 01.266-1.509l.888-.533a.015.015 0 00.007-.013l.018-1.035a1.015 1.015 0 011.174-.985l1.023.162c.005 0 .01-.001.014-.005l.679-.782zm2.37 4.254a.5.5 0 10-.708-.708L13.5 10.293l-.396-.397a.5.5 0 10-.708.708l.574.573a.75.75 0 001.06 0l1.574-1.573z" fill="currentColor" />
                                    </svg>
                                    <span className="font-medium text-gray-600">Professional Voice Clone</span>
                                    <Info className="h-4 w-4 text-gray-400" />
                                </div>
                                <p className="text-gray-600 text-sm mb-3">Create the most realistic digital replica of your voice. Requires at least 30 minutes of clean audio.</p>
                                <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
                                    5 minutes
                                </span>
                            </div>
                            <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
                                <Lock className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">You need to be on at least the Creator plan to use Professional Voice Cloning</span>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default VoiceManagement;