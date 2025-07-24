"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import Sidebar from './CollSide';
import { AudioLines, LoaderCircle, FileUp, ArrowDownNarrowWide } from "lucide-react";

import {
    Menu,
    Search,
    Copy,
    ArrowUpDown,
    ListFilter,
    Plus,
    ChevronDown,
    Clock,
    MessageCircle,
    X,
    Wand2,
    Copy as CopyIcon,
    Lock,
    Info
} from 'lucide-react';
import { SpeakerLoudIcon } from '@radix-ui/react-icons';

const VoiceManagement = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="w-full mx-auto px-6 py-8">
            {/* Top Navigation */}
            <nav className="px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left side navigation */}
                    <div className="flex items-center space-x-4 ">
                        <div className="flex items-center space-x-1 text-gray-700 hover:bg-gray-100 cursor-pointer p-2 rounded-xl">
                            {/* <Menu className="h-4 w-4" /> */}
                            <AudioLines className="h-4 w-8 text-gray-700 " />
                            <span className="text-md font-medium">Explore</span>
                        </div>
                        <div className="text-md font-medium text-gray-900 hover:bg-gray-100 rounded-xl p-2 cursor-pointer">
                            My Voices
                        </div>
                        <div className="text-md font-medium text-gray-700 hover:bg-gray-100 rounded-xl p-2 cursor-pointer">
                            Default Voices
                        </div>
                        <div className="flex items-center space-x-1 text-md font-medium text-gray-700 hover:bg-gray-100 rounded-xl p-2 cursor-pointer">
                            <span>Collections</span>
                            <ChevronDown className="h-4 w-4" />
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                            {/* <div className="h-2 w-2 rounded-full border border-gray-300"></div> */}
                            <LoaderCircle className='w-5' />
                            <span>1 / 3 slots used</span>
                        </div>
                        <Button variant="ghost" size="sm" className="text-gray-800 border border-gray-400 rounded-lg">
                            <MessageCircle className="h-1 w-1 " />
                            Feedback
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Search and Actions Bar */}
            <div className="px-6 py-4">
                <div className="flex items-center justify-between space-x-4">
                    {/* Left side - Search and actions */}
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <FileUp className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 cursor-pointer" />
                            <Input
                                placeholder="Search My Voices..."
                                className="pl-10 w-150 h-10 border-gray-300 "
                            />
                        </div>
                        <Button variant="ghost" size="sm" className="text-gray-600">
                            <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-800 border border-gray-300 rounded-lg">
                            < ArrowDownNarrowWide className="h-5 w-5 mr-2 text-gray-400" />
                            Latest
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-800 border border-gray-300 rounded-lg">
                            <ListFilter className="h-4 w-4 mr-2" />
                            Filters
                        </Button>
                    </div>

                    {/* Right side - Primary action */}
                    <Button
                        className="bg-gradient-to-r from-[#1a6bbc] to-gray-950 hover:from-[#1462b1] cursor-pointer hover:to-gray-800 transition-all rounded-xl text-white px-6 h-10"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Copy className="h-4 w-4 mr-2" />
                        Create or Clone a Voice
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <main className="px-6 py-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-12 cu hover:bg-gray-50">My Voices</h1>

                {/* Empty State */}
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="mb-6">
                        <div className="w-16 h-16 rounded-full border-2 border-gray-300 flex items-center justify-center">
                            <Clock className="h-6 w-6 text-gray-400" />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-lg font-medium text-gray-900 mb-2">No voice found</h2>
                        <p className="text-gray-600 max-w-sm">
                            Add some from library<br />
                            or create a new voice
                        </p>
                    </div>

                    <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                        <Plus className="h-4 w-4 mr-2" />
                        Create a voice
                    </Button>
                </div>
            </main>

            {/* Voice Creation Modal */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="max-w-md p-0 gap-0 bg-white border border-gray-200 shadow-xl">
                    {/* Modal Header */}
                    <DialogHeader className="px-6 py-4 border-b border-gray-100">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-8 rounded-xl  bg-gray-100 flex items-center justify-center">
                                    <svg viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg"
                                        className="w-12 h-12  rounded-xl bg-white p-2 border border-gray-100 ">
                                        <path d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7M19.163 9.337A8.126 8.126 0 0121 14.5c0 1.96-.69 3.76-1.837 5.162M16.275 11.044A5.454 5.454 0 0117.5 14.5c0 1.313-.46 2.517-1.225 3.456M13.431 12.881c.356.44.569 1.004.569 1.62 0 .614-.213 1.178-.569 1.618"
                                            stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"></path>
                                        <path d="M16.603 6.786a9.078 9.078 0 100 15.56" stroke="currentColor" strokeWidth="2.1875" strokeLinecap="round" strokeDasharray="0 4.68"></path></svg>
                                </div>
                                <DialogTitle className="text-lg font-bold text-gray-900">
                                    Add a new voice
                                </DialogTitle>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 hover:bg-gray-100"
                                onClick={() => setIsModalOpen(false)}
                            >
                                <X className="h-4 w-4 text-gray-500" />
                            </Button>
                        </div>
                    </DialogHeader>

                    {/* Modal Content */}
                    <div className="px-6 py-6 space-y-4">
                        {/* Voice Design Option */}
                        <div className="border border-red-200 rounded-xl p-4 bg-red-50/30">
                            <div className="flex items-start space-x-3">
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-2">
                                            <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
                                                className="w-5 h-5"><path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5625" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34"></path>
                                                <path d="M9.501 7a.5.5 0 01.5-.5h3.25a.5.5 0 010 1h-3.25a.5.5 0 01-.5-.5zM10 8.5a.5.5 0 000 1h1.501a.5.5 0 000-1H10zM17.276 7a1 1 0 00-1.415 0l-4.214 4.214a.5.5 0 00-.146.354V13.5a.5.5 0 00.5.5h1.932a.5.5 0 00.354-.146l4.214-4.214a1 1 0 000-1.415L17.276 7z" fill="currentColor"></path></svg>
                                            <span className="font-medium text-gray-900">Voice Design</span>
                                        </div>
                                        <button className="flex bg-gray-100 text-gray-800 font-semibold text-xs px-2 py-1  rounded-2xl">
                                            New for
                                            <div className="bg-gray-100 outline rounded-2xl  text-black text-[9px] px-2 py-0.5 ml-0.5 font-bold">V3</div>
                                        </button>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-2">
                                        Design an entirely new voice from a text prompt.
                                    </p>
                                    <button className="flex bg-gray-100 text-gray-900 font-semibold text-xs px-3 py-1  rounded-2xl">
                                        Less than a minute
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Instant Voice Clone Option */}
                        <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
                            {/* Top Content */}
                            <div className="p-4">
                                <div className="flex items-center space-x-2 mb-1">
                                    <svg
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-4 h-4 text-gray-400"
                                    >
                                        <path
                                            d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeDasharray="0 3.34"
                                        />
                                        <path
                                            d="M15 5.2c0-.741-.961-1.033-1.373-.415l-4.033 6.049A.75.75 0 0010.218 12h2.783v2.8c0 .741.962 1.033 1.374.415l4.033-6.049A.75.75 0 0017.784 8H15V5.2z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span className="font-medium text-gray-600">Instant Voice Clone</span>
                                </div>
                                <p className="text-gray-500 text-sm mb-3">Clone your voice with only 10 seconds of audio.</p>
                                <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
                                    2 minutes
                                </span>
                            </div>
                            {/* Bottom Banner */}
                            <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
                         <Lock className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">
                                    You need to be on at least the Starter plan to use Instant Voice Cloning
                                </span>
                                <button className="ml-auto text-sm px-4 py-1 bg-white border border-gray-200 rounded-lg font-semibold hover:bg-gray-100">
                                    Subscribe
                                </button>
                            </div>
                        </div>


                        {/* Professional Voice Clone Option */}
                        <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
                            {/* Top Section */}
                            <div className="p-4">
                                <div className="flex items-center space-x-2 mb-1">
                                    <svg
                                        viewBox="0 0 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="w-4 h-4 text-gray-500"
                                    >
                                        <path
                                            d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
                                            stroke="currentColor"
                                            strokeWidth="1.5625"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeDasharray="0 3.34"
                                        />
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M13.234 5.35a1.015 1.015 0 011.532 0l.68.781a.015.015 0 00.013.005l1.023-.162a1.015 1.015 0 011.174.985l.018 1.035c0 .005.003.01.007.013l.888.533c.529.318.654 1.03.266 1.51l-.652.804a.015.015 0 00-.002.014l.337.98c.201.583-.16 1.21-.766 1.327l-1.017.197a.015.015 0 00-.011.01l-.371.966c-.22.576-.9.824-1.44.524l-.906-.502a.015.015 0 00-.014 0l-.906.502c-.54.3-1.22.052-1.44-.524l-.37-.966a.015.015 0 00-.012-.01l-1.017-.197a1.015 1.015 0 01-.766-1.328l.337-.979a.015.015 0 00-.002-.014l-.652-.805a1.015 1.015 0 01.266-1.509l.888-.533a.015.015 0 00.007-.013l.018-1.035a1.015 1.015 0 011.174-.985l1.023.162c.005 0 .01-.001.014-.005l.679-.782zm2.37 4.254a.5.5 0 10-.708-.708L13.5 10.293l-.396-.397a.5.5 0 10-.708.708l.574.573a.75.75 0 001.06 0l1.574-1.573z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                    <span className="font-medium text-gray-600">Professional Voice Clone</span>
                                    <Info className="h-4 w-4 text-gray-400" />
                                </div>

                                <p className="text-gray-600 text-sm mb-3">
                                    Create the most realistic digital replica of your voice. Requires at least 30 minutes of clean audio.
                                </p>

                                <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
                                    5 minutes
                                </span>
                            </div>

                            {/* Bottom Section */}
                            <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
                                <Lock className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600">
                                    You need to be on at least the Creator plan to use Professional Voice Cloning
                                </span>
                            </div>
                        </div>

                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default VoiceManagement;

