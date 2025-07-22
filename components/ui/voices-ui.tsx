"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import Sidebar from './CollSide';
import { AudioLines, LoaderCircle } from "lucide-react";

import {
    Menu,
    Search,
    Copy,
    ArrowUpDown,
    Filter,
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

const VoiceManagement = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="w-full mx-auto px-6 py-8">
            {/* Top Navigation */}
            <nav className="px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left side navigation */}
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center space-x-1 text-gray-700">
                            {/* <Menu className="h-4 w-4" /> */}
                            <AudioLines className="h-4 w-8 text-gray-700" />
                            <span className="text-sm font-medium">Explore</span>
                        </div>
                        <div className="text-sm font-medium text-gray-900 border-blue-600 ">
                            My Voices
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                            Default Voices
                        </div>
                        <div className="flex items-center space-x-1 text-sm font-medium text-gray-700">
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
                        <Button variant="ghost" size="sm" className="text-gray-800 border border-gray-400 rounded-xl">
                            <MessageCircle className="h-1 w-1 mr-1 " />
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
                            <Input
                                placeholder="Search My Voices..."
                                className="pl-10 w-80 h-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                        <Button variant="ghost" size="sm" className="text-gray-600">
                            <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-700 border border-gray-300 rounded-lg">
                            <ArrowUpDown className="h-4 w-4 mr-2" />
                            Latest
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-700 border border-gray-300 rounded-lg">
                            <Filter className="h-4 w-4 mr-2" />
                            Filters
                        </Button>
                    </div>

                    {/* Right side - Primary action */}
                    <Button
                        className="bg-gradient-to-r from-blue-600 to-gray-900 hover:from-blue-700 hover:to-gray-800 transition-all rounded-xl text-white px-6 h-10"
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
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                                    <Wand2 className="h-4 w-4 text-gray-600" />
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
                        <div className="border border-red-200 rounded-lg p-4 bg-red-50/30">
                            <div className="flex items-start space-x-3">
                                <div className="w-5 h-5 rounded-full border-2 border-red-500 bg-red-500 flex items-center justify-center mt-0.5">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-2">
                                            <Wand2 className="h-4 w-4 text-gray-700" />
                                            <span className="font-medium text-gray-900">Voice Design</span>
                                        </div>
                                        <Badge variant="secondary" className="bg-gray-100 text-gray-700 text-xs px-2 py-1">
                                            New for 🎉
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-2">
                                        Design an entirely new voice from a text prompt.
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Less than a minute
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Instant Voice Clone Option */}
                        <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                            <div className="flex items-start space-x-3">
                                <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center mt-0.5">
                                    <div className="w-2 h-2 bg-transparent rounded-full"></div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <CopyIcon className="h-4 w-4 text-gray-700" />
                                        <span className="font-medium text-gray-900">Instant Voice Clone</span>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-2">
                                        Clone your voice with only 10 seconds of audio.
                                    </p>
                                    <p className="text-sm text-gray-500 mb-3">
                                        2 minutes
                                    </p>
                                    <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-md">
                                        <Lock className="h-4 w-4 text-gray-500" />
                                        <span className="text-sm text-gray-600">
                                            You need to be on at least the Starter plan to use Instant Voice Cloning
                                        </span>
                                        <Button variant="outline" size="sm" className="ml-auto text-xs px-3 py-1 h-7">
                                            Subscribe
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Professional Voice Clone Option */}
                        <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                            <div className="flex items-start space-x-3">
                                <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center mt-0.5">
                                    <div className="w-2 h-2 bg-transparent rounded-full"></div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <CopyIcon className="h-4 w-4 text-gray-700" />
                                        <span className="font-medium text-gray-900">Professional Voice Clone</span>
                                        <Info className="h-4 w-4 text-gray-400" />
                                    </div>
                                    <p className="text-sm text-gray-600 mb-2">
                                        Create the most realistic digital replica of your voice. Requires at least 30 minutes of clean audio.
                                    </p>
                                    <p className="text-sm text-gray-500 mb-3">
                                        5 minutes
                                    </p>
                                    <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-md">
                                        <Lock className="h-4 w-4 text-gray-500" />
                                        <span className="text-sm text-gray-600">
                                            You need to be on at least the Creator plan to use Professional Voice Cloning
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default VoiceManagement;

