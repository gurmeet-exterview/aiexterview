// "use client";

// import React, { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Badge } from '@/components/ui/badge';
// import Sidebar from './CollSide';
// import { AudioLines, LoaderCircle, FileUp, ArrowDownNarrowWide } from "lucide-react";

// import {
//     Menu,
//     Search,
//     Copy,
//     ArrowUpDown,
//     ListFilter,
//     Plus,
//     ChevronDown,
//     Clock,
//     MessageCircle,
//     X,
//     Wand2,
//     Copy as CopyIcon,
//     Lock,
//     Info
// } from 'lucide-react';
// import { SpeakerLoudIcon } from '@radix-ui/react-icons';

// const VoiceManagement = () => {
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     return (
//         <div className="w-full mx-auto px-6 py-8">
//             {/* Top Navigation */}
//             <nav className="px-6 py-4">
//                 <div className="flex items-center justify-between">
//                     {/* Left side navigation */}
//                     <div className="flex items-center space-x-4 ">
//                         <div className="flex items-center space-x-1 text-gray-700 hover:bg-gray-100 cursor-pointer p-2 rounded-xl">
//                             {/* <Menu className="h-4 w-4" /> */}
//                             <AudioLines className="h-4 w-8 text-gray-700 " />
//                             <span className="text-md font-medium">Explore</span>
//                         </div>
//                         <div className="text-md font-medium text-gray-900 hover:bg-gray-100 rounded-xl p-2 cursor-pointer">
//                             My Voices
//                         </div>
//                         <div className="text-md font-medium text-gray-700 hover:bg-gray-100 rounded-xl p-2 cursor-pointer">
//                             Default Voices
//                         </div>
//                         <div className="flex items-center space-x-1 text-md font-medium text-gray-700 hover:bg-gray-100 rounded-xl p-2 cursor-pointer">
//                             <span>Collections</span>
//                             <ChevronDown className="h-4 w-4" />
//                         </div>
//                     </div>

//                     {/* Right side */}
//                     <div className="flex items-center space-x-6">
//                         <div className="flex items-center space-x-2 text-sm text-gray-600">
//                             {/* <div className="h-2 w-2 rounded-full border border-gray-300"></div> */}
//                             <LoaderCircle className='w-5' />
//                             <span>1 / 3 slots used</span>
//                         </div>
//                         <Button variant="ghost" size="sm" className="text-gray-800 border border-gray-400 rounded-lg">
//                             <MessageCircle className="h-1 w-1 " />
//                             Feedback
//                         </Button>
//                     </div>
//                 </div>
//             </nav>

//             {/* Search and Actions Bar */}
//             <div className="px-6 py-4">
//                 <div className="flex items-center justify-between space-x-4">
//                     {/* Left side - Search and actions */}
//                     <div className="flex items-center space-x-4">
//                         <div className="relative">
//                             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//                             <FileUp className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 cursor-pointer" />
//                             <Input
//                                 placeholder="Search My Voices..."
//                                 className="pl-10 w-150 h-10 border-gray-300 "
//                             />
//                         </div>
//                         <Button variant="ghost" size="sm" className="text-gray-600">
//                             <Copy className="h-4 w-4" />
//                         </Button>
//                         <Button variant="ghost" size="sm" className="text-gray-800 border border-gray-300 rounded-lg">
//                             < ArrowDownNarrowWide className="h-5 w-5 mr-2 text-gray-400" />
//                             Latest
//                         </Button>
//                         <Button variant="ghost" size="sm" className="text-gray-800 border border-gray-300 rounded-lg">
//                             <ListFilter className="h-4 w-4 mr-2" />
//                             Filters
//                         </Button>
//                     </div>

//                     {/* Right side - Primary action */}
//                     <Button
//                         className="bg-gradient-to-r from-[#1a6bbc] to-gray-950 hover:from-[#1462b1] cursor-pointer hover:to-gray-800 transition-all rounded-xl text-white px-6 h-10"
//                         onClick={() => setIsModalOpen(true)}
//                     >
//                         {/* <Copy className="h-4 w-4 mr-2" /> */}
//                         <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-1 shrink-0 mr-[-12.5px] transition-all"><g clip-path="url(#clip0_1434_690)"><path d="M6.86108 2.10788C7.61341 1.96122 8.38697 1.96122 9.1393 2.10788C9.50068 2.17833 9.85076 1.94248 9.92121 1.58109C9.99166 1.2197 9.7558 0.869629 9.39442 0.79918C8.4736 0.619674 7.52678 0.619674 6.60596 0.79918C6.24458 0.869629 6.00873 1.2197 6.07917 1.58109C6.14962 1.94248 6.4997 2.17833 6.86108 2.10788Z" fill="white"></path><path d="M12.1069 1.92127C11.8019 1.71503 11.3874 1.79511 11.1812 2.10012C10.975 2.40513 11.055 2.81957 11.36 3.02581C11.9971 3.45652 12.5448 4.0063 12.9731 4.6449C13.1782 4.95068 13.5924 5.03229 13.8982 4.82719C14.2039 4.62209 14.2856 4.20794 14.0805 3.90217C13.5564 3.12087 12.8862 2.44823 12.1069 1.92127Z" fill="white"></path><path d="M14.4193 6.07917C14.7807 6.00873 15.1307 6.24458 15.2012 6.60596C15.3807 7.52678 15.3807 8.4736 15.2012 9.39442C15.1307 9.7558 14.7807 9.99166 14.4193 9.92121C14.0579 9.85076 13.822 9.50068 13.8925 9.1393C14.0391 8.38697 14.0391 7.61341 13.8925 6.86108C13.822 6.4997 14.0579 6.14962 14.4193 6.07917Z" fill="white"></path><path d="M14.0791 12.1069C14.2853 11.8019 14.2052 11.3874 13.9002 11.1812C13.5952 10.975 13.1808 11.055 12.9745 11.36C12.5438 11.9971 11.994 12.5448 11.3554 12.9731C11.0497 13.1782 10.968 13.5924 11.1731 13.8982C11.3782 14.2039 11.7924 14.2856 12.0982 14.0805C12.8795 13.5564 13.5521 12.8862 14.0791 12.1069Z" fill="white"></path><path d="M6.07915 14.4194C6.14953 14.058 6.49955 13.8221 6.86095 13.8925C7.61338 14.039 8.387 14.039 9.13943 13.8925C9.50083 13.8221 9.85085 14.058 9.92123 14.4194C9.99161 14.7808 9.75569 15.1308 9.39429 15.2012C8.47354 15.3805 7.52684 15.3805 6.60609 15.2012C6.24469 15.1308 6.00877 14.7808 6.07915 14.4194Z" fill="white"></path><path d="M3.02719 11.3554C2.82209 11.0497 2.40795 10.968 2.10217 11.1731C1.7964 11.3782 1.71479 11.7924 1.91989 12.0982C2.44395 12.8795 3.1141 13.5521 3.89345 14.0791C4.19847 14.2853 4.61291 14.2052 4.81914 13.9002C5.02538 13.5952 4.9453 13.1808 4.64029 12.9745C4.00328 12.5438 3.45554 11.994 3.02719 11.3554Z" fill="white"></path><path d="M1.58109 6.07917C1.94248 6.14962 2.17833 6.4997 2.10788 6.86108C1.96122 7.61341 1.96122 8.38697 2.10788 9.1393C2.17833 9.50068 1.94248 9.85076 1.58109 9.92121C1.2197 9.99166 0.869629 9.7558 0.79918 9.39442C0.619674 8.4736 0.619674 7.52678 0.79918 6.60596C0.869629 6.24458 1.2197 6.00873 1.58109 6.07917Z" fill="white"></path><path d="M4.6449 3.02719C4.95068 2.82209 5.03229 2.40795 4.82719 2.10217C4.62209 1.7964 4.20794 1.71479 3.90217 1.91989C3.12087 2.44395 2.44823 3.1141 1.92127 3.89345C1.71503 4.19847 1.79511 4.61291 2.10012 4.81914C2.40513 5.02538 2.81957 4.9453 3.02581 4.64029C3.45652 4.00328 4.0063 3.45554 4.6449 3.02719Z" fill="white"></path></g><defs><clipPath id="clip0_1434_690"><rect width="16" height="16" fill="white"></rect></clipPath></defs></svg>
//                         <img className='w-5 realtive right-5.5' src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75" alt="" />
//                         Create or Clone a Voice
//                     </Button>
//                 </div>
//             </div>

//             {/* Main Content */}
//             <main className="px-6 py-8">
//                 <h1 className="text-2xl font-bold text-gray-900 mb-12 cu hover:bg-gray-50">My Voices</h1>

//                 {/* Empty State */}
//                 <div className="flex flex-col items-center justify-center py-20">
//                     <div className="mb-6">
//                         <div className="w-16 h-16 rounded-full border-2 border-gray-300 flex items-center justify-center">
//                             <Clock className="h-6 w-6 text-gray-400" />
//                         </div>
//                     </div>

//                     <div className="text-center mb-8">
//                         <h2 className="text-lg font-medium text-gray-900 mb-2">No voice found</h2>
//                         <p className="text-gray-600 max-w-sm">
//                             Add some from library<br />
//                             or create a new voice
//                         </p>
//                     </div>

//                     <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
//                         <Plus className="h-4 w-4 mr-2" />
//                         Create a voice
//                     </Button>
//                 </div>
//             </main>

//             {/* Voice Creation Modal */}
//             <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//                 <DialogContent className="max-w-md p-0 gap-0 bg-white border border-gray-200 shadow-xl">
//                     {/* Modal Header */}
//                     <DialogHeader className="px-6 py-4 border-b border-gray-100">
//                         <div className="flex items-center justify-between">
//                             <div className="flex items-center space-x-3">
//                                 <div className="w-12 h-8 rounded-xl  bg-gray-100 flex items-center justify-center">
//                                     <svg viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg"
//                                         className="w-12 h-12  rounded-xl bg-white p-2 border border-gray-100 ">
//                                         <path d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7M19.163 9.337A8.126 8.126 0 0121 14.5c0 1.96-.69 3.76-1.837 5.162M16.275 11.044A5.454 5.454 0 0117.5 14.5c0 1.313-.46 2.517-1.225 3.456M13.431 12.881c.356.44.569 1.004.569 1.62 0 .614-.213 1.178-.569 1.618"
//                                             stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"></path>
//                                         <path d="M16.603 6.786a9.078 9.078 0 100 15.56" stroke="currentColor" strokeWidth="2.1875" strokeLinecap="round" strokeDasharray="0 4.68"></path></svg>
//                                 </div>
//                                 <DialogTitle className="text-lg font-bold text-gray-900">
//                                     Add a new voice
//                                 </DialogTitle>
//                             </div>
//                             <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 className="h-8 w-8 p-0 hover:bg-gray-100"
//                                 onClick={() => setIsModalOpen(false)}
//                             >
//                                 <X className="h-4 w-4 text-gray-500" />
//                             </Button>
//                         </div>
//                     </DialogHeader>

//                     {/* Modal Content */}
//                     <div className="px-6 py-6 space-y-4">
//                         {/* Voice Design Option */}
//                         <div className="border border-red-200 rounded-xl p-4 bg-red-50/30">
//                             <div className="flex items-start space-x-3">
//                                 <div className="flex-1">
//                                     <div className="flex items-center justify-between mb-2">
//                                         <div className="flex items-center space-x-2">
//                                             <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
//                                                 className="w-5 h-5"><path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5625" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34"></path>
//                                                 <path d="M9.501 7a.5.5 0 01.5-.5h3.25a.5.5 0 010 1h-3.25a.5.5 0 01-.5-.5zM10 8.5a.5.5 0 000 1h1.501a.5.5 0 000-1H10zM17.276 7a1 1 0 00-1.415 0l-4.214 4.214a.5.5 0 00-.146.354V13.5a.5.5 0 00.5.5h1.932a.5.5 0 00.354-.146l4.214-4.214a1 1 0 000-1.415L17.276 7z" fill="currentColor"></path></svg>
//                                             <span className="font-medium text-gray-900">Voice Design</span>
//                                         </div>
//                                         <button className="flex bg-gray-100 text-gray-800 font-semibold text-xs px-2 py-1  rounded-2xl">
//                                             New for
//                                             <div className="bg-gray-100 outline rounded-2xl  text-black text-[9px] px-2 py-0.5 ml-0.5 font-bold">V3</div>
//                                         </button>
//                                     </div>
//                                     <p className="text-sm text-gray-600 mb-2">
//                                         Design an entirely new voice from a text prompt.
//                                     </p>
//                                     <button className="flex bg-gray-100 text-gray-900 font-semibold text-xs px-3 py-1  rounded-2xl">
//                                         Less than a minute
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Instant Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             {/* Top Content */}
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-400"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             d="M15 5.2c0-.741-.961-1.033-1.373-.415l-4.033 6.049A.75.75 0 0010.218 12h2.783v2.8c0 .741.962 1.033 1.374.415l4.033-6.049A.75.75 0 0017.784 8H15V5.2z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Instant Voice Clone</span>
//                                 </div>
//                                 <p className="text-gray-500 text-sm mb-3">Clone your voice with only 10 seconds of audio.</p>
//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     2 minutes
//                                 </span>
//                             </div>
//                             {/* Bottom Banner */}
//                             <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Starter plan to use Instant Voice Cloning
//                                 </span>
//                                 <button className="ml-auto text-sm px-4 py-1 bg-white border border-gray-200 rounded-lg font-semibold hover:bg-gray-100">
//                                     Subscribe
//                                 </button>
//                             </div>
//                         </div>


//                         {/* Professional Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             {/* Top Section */}
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-500"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5625"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             fillRule="evenodd"
//                                             clipRule="evenodd"
//                                             d="M13.234 5.35a1.015 1.015 0 011.532 0l.68.781a.015.015 0 00.013.005l1.023-.162a1.015 1.015 0 011.174.985l.018 1.035c0 .005.003.01.007.013l.888.533c.529.318.654 1.03.266 1.51l-.652.804a.015.015 0 00-.002.014l.337.98c.201.583-.16 1.21-.766 1.327l-1.017.197a.015.015 0 00-.011.01l-.371.966c-.22.576-.9.824-1.44.524l-.906-.502a.015.015 0 00-.014 0l-.906.502c-.54.3-1.22.052-1.44-.524l-.37-.966a.015.015 0 00-.012-.01l-1.017-.197a1.015 1.015 0 01-.766-1.328l.337-.979a.015.015 0 00-.002-.014l-.652-.805a1.015 1.015 0 01.266-1.509l.888-.533a.015.015 0 00.007-.013l.018-1.035a1.015 1.015 0 011.174-.985l1.023.162c.005 0 .01-.001.014-.005l.679-.782zm2.37 4.254a.5.5 0 10-.708-.708L13.5 10.293l-.396-.397a.5.5 0 10-.708.708l.574.573a.75.75 0 001.06 0l1.574-1.573z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Professional Voice Clone</span>
//                                     <Info className="h-4 w-4 text-gray-400" />
//                                 </div>

//                                 <p className="text-gray-600 text-sm mb-3">
//                                     Create the most realistic digital replica of your voice. Requires at least 30 minutes of clean audio.
//                                 </p>

//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     5 minutes
//                                 </span>
//                             </div>

//                             {/* Bottom Section */}
//                             <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Creator plan to use Professional Voice Cloning
//                                 </span>
//                             </div>
//                         </div>

//                     </div>
//                 </DialogContent>
//             </Dialog>
//         </div>
//     );
// };

// export default VoiceManagement;

// test 
// "use client";

// import React, { useState } from "react";
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Badge } from '@/components/ui/badge';
// import {
//     AudioLines,
//     LoaderCircle,
//     FileUp,
//     ArrowDownNarrowWide,
//     Menu,
//     Search,
//     Copy,
//     ArrowUpDown,
//     ListFilter,
//     Plus,
//     ChevronDown,
//     Clock,
//     MessageCircle,
//     X,
//     Wand2,
//     Lock,
//     Info,
// } from "lucide-react";

// const VoiceManagement = () => {
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     return (
//         <div className="w-full px-4 md:px-6 py-6 md:py-8">
//             {/* Top Navigation */}
//             <nav className="mb-4">
//                 <div className="flex flex-wrap items-center justify-between gap-4">
//                     {/* Left Side */}
//                     <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-gray-700">
//                         <div className="flex items-center gap-1 hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             <AudioLines className="w-5 h-5" />
//                             <span className="text-sm font-medium">Explore</span>
//                         </div>
//                         <div className="text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             My Voices
//                         </div>
//                         <div className="text-sm md:text-base text-gray-700 font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             Default Voices
//                         </div>
//                         <div className="flex items-center gap-1 text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             <span>Collections</span>
//                             <ChevronDown className="w-4 h-4" />
//                         </div>
//                     </div>

//                     {/* Right Side */}
//                     <div className="flex items-center gap-4">
//                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                             <LoaderCircle className="w-5 h-5" />
//                             <span className="hidden sm:inline">1 / 3 slots used</span>
//                         </div>
//                         <Button variant="ghost" size="sm" className="border border-gray-400 text-sm">
//                             <MessageCircle className="w-4 h-4 mr-1" />
//                             Feedback
//                         </Button>
//                     </div>
//                 </div>
//             </nav>

//             {/* Search and Action Bar */}
//             <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
//                 <div className="flex flex-wrap items-center gap-3">
//                     <div className="relative w-full sm:w-64">
//                         <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                         <FileUp className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer w-4 h-4" />
//                         <Input
//                             placeholder="Search My Voices..."
//                             className="pl-10 pr-10 h-10"
//                         />
//                     </div>
//                     <Button variant="ghost" size="sm">
//                         <Copy className="w-4 h-4" />
//                     </Button>
//                     <Button variant="ghost" size="sm" className="border border-gray-300">
//                         <ArrowDownNarrowWide className="w-4 h-4 mr-1" />
//                         Latest
//                     </Button>
//                     <Button variant="ghost" size="sm" className="border border-gray-300">
//                         <ListFilter className="w-4 h-4 mr-1" />
//                         Filters
//                     </Button>
//                 </div>

//                 <Button
//                     onClick={() => setIsModalOpen(true)}
//                     className="bg-gradient-to-r from-blue-600 to-gray-900 text-white rounded-xl px-4 py-2 hover:from-blue-500 hover:to-gray-800 flex items-center gap-2"
//                 >
//                     <img
//                         className="w-5 h-5"
//                         src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75"
//                         alt="icon"
//                     />
//                     Create or Clone a Voice
//                 </Button>
//             </div>

//             {/* Main Content */}
//             <main>
//                 <h1 className="text-2xl font-bold text-gray-900 mb-8 hover:bg-gray-50">
//                     My Voices
//                 </h1>

//                 <div className="flex flex-col items-center justify-center py-20 text-center">
//                     <div className="w-16 h-16 mb-6 rounded-full border-2 border-gray-300 flex items-center justify-center">
//                         <Clock className="w-6 h-6 text-gray-400" />
//                     </div>
//                     <h2 className="text-lg font-medium text-gray-900 mb-1">
//                         No voice found
//                     </h2>
//                     <p className="text-gray-600 mb-6">
//                         Add some from library<br />or create a new voice
//                     </p>
//                     <Button variant="outline" className="border-gray-300">
//                         <Plus className="w-4 h-4 mr-2" />
//                         Create a voice
//                     </Button>
//                 </div>
//             </main>

//             {/* Voice Creation Modal */}
//             <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//                 <DialogContent className="w-full max-w-[90%] md:max-w-lg p-0 bg-white">
//                     <DialogHeader className="p-4 border-b">
//                         <div className="flex items-center justify-between">
//                             <div className="flex items-center gap-3">
//                                 <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
//                                     <svg
//                                         viewBox="0 0 28 29"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-6 h-6 text-gray-800"
//                                     >
//                                         <path
//                                             d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7"
//                                             stroke="currentColor"
//                                             strokeWidth="1.75"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                         />
//                                         <path
//                                             d="M16.603 6.786a9.078 9.078 0 100 15.56"
//                                             stroke="currentColor"
//                                             strokeWidth="2.1875"
//                                             strokeLinecap="round"
//                                             strokeDasharray="0 4.68"
//                                         />
//                                     </svg>
//                                 </div>
//                                 <DialogTitle className="text-lg font-bold text-gray-900">
//                                     Add a new voice
//                                 </DialogTitle>
//                             </div>
//                             <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
//                                 <X className="w-4 h-4 text-gray-500" />
//                             </Button>
//                         </div>
//                     </DialogHeader>

//                     <div className="p-4 space-y-4">
//                         {/* Sections: Design, Instant Clone, Pro Clone (unchanged structure) */}
//                         {/* You can continue to use your existing blocks for these cards */}
//                          <div className="px-6 py-6 space-y-4">
//                         {/* Voice Design Option */}
//                         <div className="border border-red-200 rounded-xl p-4 bg-red-50/30">
//                             <div className="flex items-start space-x-3">
//                                 <div className="flex-1">
//                                     <div className="flex items-center justify-between mb-2">
//                                         <div className="flex items-center space-x-2">
//                                             <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
//                                                 className="w-5 h-5"><path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5625" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34"></path>
//                                                 <path d="M9.501 7a.5.5 0 01.5-.5h3.25a.5.5 0 010 1h-3.25a.5.5 0 01-.5-.5zM10 8.5a.5.5 0 000 1h1.501a.5.5 0 000-1H10zM17.276 7a1 1 0 00-1.415 0l-4.214 4.214a.5.5 0 00-.146.354V13.5a.5.5 0 00.5.5h1.932a.5.5 0 00.354-.146l4.214-4.214a1 1 0 000-1.415L17.276 7z" fill="currentColor"></path></svg>
//                                             <span className="font-medium text-gray-900">Voice Design</span>
//                                         </div>
//                                         <button className="flex bg-gray-100 text-gray-800 font-semibold text-xs px-2 py-1  rounded-2xl">
//                                             New for
//                                             <div className="bg-gray-100 outline rounded-2xl  text-black text-[9px] px-2 py-0.5 ml-0.5 font-bold">V3</div>
//                                         </button>
//                                     </div>
//                                     <p className="text-sm text-gray-600 mb-2">
//                                         Design an entirely new voice from a text prompt.
//                                     </p>
//                                     <button className="flex bg-gray-100 text-gray-900 font-semibold text-xs px-3 py-1  rounded-2xl">
//                                         Less than a minute
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Instant Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             {/* Top Content */}
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-400"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             d="M15 5.2c0-.741-.961-1.033-1.373-.415l-4.033 6.049A.75.75 0 0010.218 12h2.783v2.8c0 .741.962 1.033 1.374.415l4.033-6.049A.75.75 0 0017.784 8H15V5.2z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Instant Voice Clone</span>
//                                 </div>
//                                 <p className="text-gray-500 text-sm mb-3">Clone your voice with only 10 seconds of audio.</p>
//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     2 minutes
//                                 </span>
//                             </div>
//                             {/* Bottom Banner */}
//                             <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Starter plan to use Instant Voice Cloning
//                                 </span>
//                                 <button className="ml-auto text-sm px-4 py-1 bg-white border border-gray-200 rounded-lg font-semibold hover:bg-gray-100">
//                                     Subscribe
//                                 </button>
//                             </div>
//                         </div>


//                         {/* Professional Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             {/* Top Section */}
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-500"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5625"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             fillRule="evenodd"
//                                             clipRule="evenodd"
//                                             d="M13.234 5.35a1.015 1.015 0 011.532 0l.68.781a.015.015 0 00.013.005l1.023-.162a1.015 1.015 0 011.174.985l.018 1.035c0 .005.003.01.007.013l.888.533c.529.318.654 1.03.266 1.51l-.652.804a.015.015 0 00-.002.014l.337.98c.201.583-.16 1.21-.766 1.327l-1.017.197a.015.015 0 00-.011.01l-.371.966c-.22.576-.9.824-1.44.524l-.906-.502a.015.015 0 00-.014 0l-.906.502c-.54.3-1.22.052-1.44-.524l-.37-.966a.015.015 0 00-.012-.01l-1.017-.197a1.015 1.015 0 01-.766-1.328l.337-.979a.015.015 0 00-.002-.014l-.652-.805a1.015 1.015 0 01.266-1.509l.888-.533a.015.015 0 00.007-.013l.018-1.035a1.015 1.015 0 011.174-.985l1.023.162c.005 0 .01-.001.014-.005l.679-.782zm2.37 4.254a.5.5 0 10-.708-.708L13.5 10.293l-.396-.397a.5.5 0 10-.708.708l.574.573a.75.75 0 001.06 0l1.574-1.573z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Professional Voice Clone</span>
//                                     <Info className="h-4 w-4 text-gray-400" />
//                                 </div>

//                                 <p className="text-gray-600 text-sm mb-3">
//                                     Create the most realistic digital replica of your voice. Requires at least 30 minutes of clean audio.
//                                 </p>

//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     5 minutes
//                                 </span>
//                             </div>

//                             {/* Bottom Section */}
//                             <div className="flex items-center gap-2 bg-gray-100 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Creator plan to use Professional Voice Cloning
//                                 </span>
//                             </div>
//                         </div>

//                     </div>
//                     </div>
//                 </DialogContent>
//             </Dialog>
//         </div>
//     );
// };

// export default VoiceManagement;


// "use client";

// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import {
//     AudioLines,
//     LoaderCircle,
//     FileUp,
//     ArrowDownNarrowWide,
//     Menu,
//     Search,
//     Copy,
//     ArrowUpDown,
//     ListFilter,
//     Plus,
//     ChevronDown,
//     Clock,
//     MessageCircle,
//     X,
//     Wand2,
//     Lock,
//     Info,
// } from "lucide-react";

// const VoiceManagement = () => {
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     return (
//         <div className="w-full px-4 md:px-6 py-6 md:py-8">
//             {/* Top Navigation */}
//             <nav className="mb-4">
//                 {/* Desktop Nav */}
//                 <div className="hidden md:flex flex-wrap items-center justify-between gap-4">
//                     {/* Left Side */}
//                     <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-gray-700">
//                         <div className="flex items-center gap-1 hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             <AudioLines className="w-5 h-5" />
//                             <span className="text-sm font-medium">Explore</span>
//                         </div>
//                         <div className="text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             My Voices
//                         </div>
//                         <div className="text-sm md:text-base text-gray-700 font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             Default Voices
//                         </div>
//                         <div className="flex items-center gap-1 text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             <span>Collections</span>
//                             <ChevronDown className="w-4 h-4" />
//                         </div>
//                     </div>

//                     {/* Right Side */}
//                     <div className="flex items-center gap-4">
//                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                             <LoaderCircle className="w-5 h-5" />
//                             <span className="hidden sm:inline">1 / 3 slots used</span>
//                         </div>
//                         <Button variant="ghost" size="sm" className="border border-gray-400 text-sm">
//                             <MessageCircle className="w-4 h-4 mr-1" />
//                             Feedback
//                         </Button>
//                     </div>
//                 </div>

//                 {/* Mobile Tab-like Navigation */}
//                 <div className="md:hidden w-full  mb-12">
//                     <button className="w-full bg-black text-white font-medium py-2  rounded-2xl text-center text-sm">
//                      Explore
//                     </button>
//                 </div>
//             </nav>

//             {/* Search and Action Bar */}
//             <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
//                 <div className="flex flex-wrap items-center gap-3">
//                     <div className="relative w-full sm:w-64">
//                         <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                         <FileUp className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer w-4 h-4" />
//                         <Input
//                             placeholder="Search My Voices..."
//                             className="pl-10 pr-10 h-10 rounded-xl md:rounded-lg"
//                         />
//                     </div>
//                     <Button variant="ghost" size="sm">
//                         <Copy className="w-4 h-4" />
//                     </Button>
//                     <Button variant="ghost" size="sm" className="border border-gray-300">
//                         <ArrowDownNarrowWide className="w-4 h-4 mr-1" />
//                         Latest
//                     </Button>
//                     <Button variant="ghost" size="sm" className="border border-gray-300">
//                         <ListFilter className="w-4 h-4 mr-1" />
//                         Filters
//                     </Button>
//                 </div>

//                 <Button
//                     onClick={() => setIsModalOpen(true)}
//                     className="bg-gradient-to-r from-blue-600 to-gray-900 text-white rounded-xl px-4 py-2 hover:from-blue-500 hover:to-gray-800 flex items-center gap-2"
//                 >
//                     <img
//                         className="w-5 h-5"
//                         src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75"
//                         alt="icon"
//                     />
//                     Create or Clone a Voice
//                 </Button>
//             </div>

//             {/* Main Content */}
//             <main>
//                 <h1 className="text-2xl font-bold text-gray-900 mb-8 hover:bg-gray-50">
//                     My Voices
//                 </h1>

//                 <div className="flex flex-col items-center justify-center py-20 text-center">
//                     <div className="w-16 h-16 mb-6 rounded-full border-2 border-gray-300 flex items-center justify-center">
//                         <Clock className="w-6 h-6 text-gray-400" />
//                     </div>
//                     <h2 className="text-lg font-medium text-gray-900 mb-1">
//                         No voice found
//                     </h2>
//                     <p className="text-gray-600 mb-6">
//                         Add some from library<br />or create a new voice
//                     </p>
//                     <Button variant="outline" className="border-gray-300">
//                         <Plus className="w-4 h-4 mr-2" />
//                         Create a voice
//                     </Button>
//                 </div>
//             </main>

//             {/* Dialog for Create or Clone */}
//             <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//                 <DialogContent className="w-full max-w-[90%] md:max-w-lg p-0 bg-white">
//                     <DialogHeader className="p-4 border-b">
//                         <div className="flex items-center justify-between">
//                             <div className="flex items-center gap-3">
//                                 <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
//                                     <svg viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-800">
//                                         <path d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
//                                         <path d="M16.603 6.786a9.078 9.078 0 100 15.56" stroke="currentColor" strokeWidth="2.1875" strokeLinecap="round" strokeDasharray="0 4.68" />
//                                     </svg>
//                                 </div>
//                                 <DialogTitle className="text-lg font-bold text-gray-900">Add a new voice</DialogTitle>
//                             </div>
//                             <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
//                                 <X className="w-4 h-4 text-gray-500" />
//                             </Button>
//                         </div>
//                     </DialogHeader>

//                     <div className="p-4 space-y-4">
//                         {/* ... voice design cards go here ... */}
//                          <DialogContent className="max-w-md p-0 gap-0 bg-white border border-gray-200 shadow-xl">
//                     {/* Modal Header */}
//                     <DialogHeader className="px-6 py-4 border-b border-gray-100">
//                         <div className="flex items-center justify-between">
//                             <div className="flex items-center space-x-3">
//                                 <div className="w-12 h-8 rounded-xl  bg-gray-100 flex items-center justify-center">
//                                     <svg viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg"
//                                         className="w-12 h-12  rounded-xl bg-white p-2 border border-gray-100 ">
//                                         <path d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7M19.163 9.337A8.126 8.126 0 0121 14.5c0 1.96-.69 3.76-1.837 5.162M16.275 11.044A5.454 5.454 0 0117.5 14.5c0 1.313-.46 2.517-1.225 3.456M13.431 12.881c.356.44.569 1.004.569 1.62 0 .614-.213 1.178-.569 1.618"
//                                             stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"></path>
//                                         <path d="M16.603 6.786a9.078 9.078 0 100 15.56" stroke="currentColor" strokeWidth="2.1875" strokeLinecap="round" strokeDasharray="0 4.68"></path></svg>
//                                 </div>
//                                 <DialogTitle className="text-lg font-bold text-gray-900">
//                                     Add a new voice
//                                 </DialogTitle>
//                             </div>
//                             <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 className="h-8 w-8 p-0 hover:bg-gray-100"
//                                 onClick={() => setIsModalOpen(false)}
//                             >
//                                 <X className="h-4 w-4 text-gray-500" />
//                             </Button>
//                         </div>
//                     </DialogHeader>

//                     {/* Modal Content */}
//                     <div className="px-6 py-6 space-y-4">
//                         {/* Voice Design Option */}
//                         <div className="border border-red-200 rounded-xl p-4 bg-red-50/30">
//                             <div className="flex items-start space-x-3">
//                                 <div className="flex-1">
//                                     <div className="flex items-center justify-between mb-2">
//                                         <div className="flex items-center space-x-2">
//                                             <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
//                                                 className="w-5 h-5"><path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5625" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34"></path>
//                                                 <path d="M9.501 7a.5.5 0 01.5-.5h3.25a.5.5 0 010 1h-3.25a.5.5 0 01-.5-.5zM10 8.5a.5.5 0 000 1h1.501a.5.5 0 000-1H10zM17.276 7a1 1 0 00-1.415 0l-4.214 4.214a.5.5 0 00-.146.354V13.5a.5.5 0 00.5.5h1.932a.5.5 0 00.354-.146l4.214-4.214a1 1 0 000-1.415L17.276 7z" fill="currentColor"></path></svg>
//                                             <span className="font-medium text-gray-900">Voice Design</span>
//                                         </div>
//                                         <button className="flex bg-gray-100 text-gray-800 font-semibold text-xs px-2 py-1  rounded-2xl">
//                                             New for
//                                             <div className="bg-gray-100 outline rounded-2xl  text-black text-[9px] px-2 py-0.5 ml-0.5 font-bold">V3</div>
//                                         </button>
//                                     </div>
//                                     <p className="text-sm text-gray-600 mb-2">
//                                         Design an entirely new voice from a text prompt.
//                                     </p>
//                                     <button className="flex bg-gray-100 text-gray-900 font-semibold text-xs px-3 py-1  rounded-2xl">
//                                         Less than a minute
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Instant Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             {/* Top Content */}
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-400"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             d="M15 5.2c0-.741-.961-1.033-1.373-.415l-4.033 6.049A.75.75 0 0010.218 12h2.783v2.8c0 .741.962 1.033 1.374.415l4.033-6.049A.75.75 0 0017.784 8H15V5.2z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Instant Voice Clone</span>
//                                 </div>
//                                 <p className="text-gray-500 text-sm mb-3">Clone your voice with only 10 seconds of audio.</p>
//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     2 minutes
//                                 </span>
//                             </div>
//                             {/* Bottom Banner */}
//                             <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Starter plan to use Instant Voice Cloning
//                                 </span>
//                                 <button className="ml-auto text-sm px-4 py-1 bg-white border border-gray-200 rounded-lg font-semibold hover:bg-gray-100">
//                                     Subscribe
//                                 </button>
//                             </div>
//                         </div>


//                         {/* Professional Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             {/* Top Section */}
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-500"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5625"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             fillRule="evenodd"
//                                             clipRule="evenodd"
//                                             d="M13.234 5.35a1.015 1.015 0 011.532 0l.68.781a.015.015 0 00.013.005l1.023-.162a1.015 1.015 0 011.174.985l.018 1.035c0 .005.003.01.007.013l.888.533c.529.318.654 1.03.266 1.51l-.652.804a.015.015 0 00-.002.014l.337.98c.201.583-.16 1.21-.766 1.327l-1.017.197a.015.015 0 00-.011.01l-.371.966c-.22.576-.9.824-1.44.524l-.906-.502a.015.015 0 00-.014 0l-.906.502c-.54.3-1.22.052-1.44-.524l-.37-.966a.015.015 0 00-.012-.01l-1.017-.197a1.015 1.015 0 01-.766-1.328l.337-.979a.015.015 0 00-.002-.014l-.652-.805a1.015 1.015 0 01.266-1.509l.888-.533a.015.015 0 00.007-.013l.018-1.035a1.015 1.015 0 011.174-.985l1.023.162c.005 0 .01-.001.014-.005l.679-.782zm2.37 4.254a.5.5 0 10-.708-.708L13.5 10.293l-.396-.397a.5.5 0 10-.708.708l.574.573a.75.75 0 001.06 0l1.574-1.573z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Professional Voice Clone</span>
//                                     <Info className="h-4 w-4 text-gray-400" />
//                                 </div>

//                                 <p className="text-gray-600 text-sm mb-3">
//                                     Create the most realistic digital replica of your voice. Requires at least 30 minutes of clean audio.
//                                 </p>

//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     5 minutes
//                                 </span>
//                             </div>

//                             {/* Bottom Section */}
//                             <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Creator plan to use Professional Voice Cloning
//                                 </span>
//                             </div>
//                         </div>

//                     </div>
//                 </DialogContent> 
//                     </div>
//                 </DialogContent>
//             </Dialog>
//         </div>
//     );
// };

// export default VoiceManagement;



// "use client";

// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import {
//     AudioLines,
//     LoaderCircle,
//     FileUp,
//     ArrowDownNarrowWide, // Used for Latest
//     Menu,
//     Search,
//     Copy,
//     ArrowUpDown,
//     ListFilter, // Used for Filters
//     Plus,
//     ChevronDown,
//     Clock,
//     MessageCircle,
//     X,
//     Wand2,
//     Lock,
//     Info,
//     Bell,
//     User2
// } from "lucide-react";

// // The DocumentUploadIcon to match the one in image_886b9b.png
// const DocumentUploadIcon = () => (
//     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//         <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
//         <polyline points="14 2 14 8 20 8"></polyline>
//         <path d="M12 17v-6"></path>
//         <path d="M9.5 14.5l2.5-2.5 2.5 2.5"></path>
//     </svg>
// );


// const VoiceManagement = () => {
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     return (
//         <div className="w-full px-4 md:px-6 py-6 md:py-8">
//             {/* Top Navigation */}
//             <nav className="mb-4">
//                 {/* Desktop Nav - ORIGINAL CODE, COMPLETELY UNTOUCHED */}
//                 <div className="hidden md:flex flex-wrap items-center justify-between gap-4">
//                     {/* Left Side */}
//                     <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-gray-700">
//                         <div className="flex items-center gap-1 hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             <AudioLines className="w-5 h-5" />
//                             <span className="text-sm font-medium">Explore</span>
//                         </div>
//                         <div className="text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             My Voices
//                         </div>
//                         <div className="text-sm md:text-base text-gray-700 font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             Default Voices
//                         </div>
//                         <div className="flex items-center gap-1 text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
//                             <span>Collections</span>
//                             <ChevronDown className="w-4 h-4" />
//                         </div>
//                     </div>

//                     {/* Right Side */}
//                     <div className="flex items-center gap-4">
//                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                             <LoaderCircle className="w-5 h-5" />
//                             <span className="hidden sm:inline">1 / 3 slots used</span>
//                         </div>
//                         <Button variant="ghost" size="sm" className="border border-gray-400 text-sm">
//                             <MessageCircle className="w-4 h-4 mr-1" />
//                             Feedback
//                         </Button>
//                     </div>
//                 </div>


//                 {/* Mobile "My Voices" tab - MODIFIED ONLY FOR MOBILE */}
//                 <div className="md:hidden w-full mb-4"> {/* Reduced mb-12 to mb-4 to bring search bar closer, matching image */}
//                     <button className="w-full bg-black text-white font-medium py-2 rounded-2xl text-center text-sm">
//                         My Voices
//                     </button>
//                 </div>
//             </nav>

//             {/* Search and Action Bar - MODIFIED ONLY FOR MOBILE ALIGNMENT */}
//             <div className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"> {/* Changed to flex-col on mobile */}
//                 {/* Search input and its adjacent buttons for mobile and desktop */}
//                 <div className="flex items-center gap-2 w-full"> {/* `w-full` applied to this container for mobile */}
//                     <div className="relative flex-1"> {/* `flex-1` makes the input take available space */}
//                         <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
//                         <Input
//                             placeholder="Search My Voices..."
//                             className="pl-10 pr-4 h-10 rounded-xl md:rounded-lg w-full"
//                         />
//                     </div>

//                     {/* Mobile-specific filter and latest buttons - display only on mobile, next to search */}
//                     <div className="flex items-center gap-2 md:hidden"> {/* Only visible on mobile (`md:hidden`) */}
//                         <Button variant="outline" size="icon" className="h-10 w-10 border border-gray-300 rounded-lg">
//                             <ListFilter className="w-4 h-4" />
//                         </Button>
//                         <Button variant="outline" size="icon" className="h-10 w-10 border border-gray-300 rounded-lg">
//                             <ArrowDownNarrowWide className="w-4 h-4" />
//                         </Button>
//                     </div>

//                     {/* Desktop-specific buttons - hidden on mobile (`hidden md:flex`) */}
//                     <Button variant="ghost" size="icon" className="h-10 w-10 border border-gray-300 rounded-lg hidden md:flex">
//                         <DocumentUploadIcon />
//                     </Button>
//                     <Button variant="ghost" size="sm" className="hidden md:flex border border-gray-300">
//                         <ArrowDownNarrowWide className="w-4 h-4 mr-1" />
//                         Latest
//                     </Button>
//                     <Button variant="ghost" size="sm" className="hidden md:flex border border-gray-300">
//                         <ListFilter className="w-4 h-4 mr-1" />
//                         Filters
//                     </Button>
//                 </div>

//                 {/* Create or Clone a Voice button - `w-full` for mobile, `md:w-auto` for desktop */}
//                 <Button
//                     onClick={() => setIsModalOpen(true)}
//                     className="bg-gradient-to-r from-blue-600 to-gray-900 text-white rounded-xl px-4 py-2 hover:from-blue-500 hover:to-gray-800 flex items-center gap-2 w-full md:w-auto"
//                 >
//                     <img
//                         className="w-4 h-4"
//                         src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75"
//                         alt="icon"
//                     />
//                     Create or Clone a Voice
//                 </Button>
//             </div>


//             {/* Main Content - My Voices List / No Voice Found */}
//             <main>
//                 <h1 className="text-2xl font-bold text-gray-900 mb-4"> {/* Reduced mb-8 to mb-4 to match image spacing */}
//                     My Voices
//                 </h1>

//                 {/* Display the 'hghg' voice entry based on image_885c77.png and image_886001.png */}
//                 <div className="grid grid-cols-1 gap-4">
//                     <div className="flex items-center justify-between p-2 hover:bg-gray-100 rounded-xl">
//                         <div className="flex items-center gap-3">
//                             {/* Voice Icon/Avatar from image_886001.png */}
//                             <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#E0FFE0] text-[#006400] overflow-hidden"> {/* Adjusted background/text color for better match */}
//                                 {/* The 'Voir' text from the image, or replace with an actual icon */}
//                                 <span className="font-semibold text-xs">Voir</span>
//                             </div>
//                             <div>
//                                 <h3 className="text-base font-semibold text-gray-900">hghg</h3>
//                                 <p className="text-sm text-gray-600">A deep, booming male voice of a massive...</p>
//                             </div>
//                         </div>
//                         <div className="flex items-center gap-2">
//                             <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-play">
//                                     <polygon points="5 3 19 12 5 21 5 3"/>
//                                 </svg>
//                             </Button>
//                             <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
//                                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-ellipsis">
//                                     <circle cx="12" cy="12" r="1"/>
//                                     <circle cx="19" cy="12" r="1"/>
//                                     <circle cx="5" cy="12" r="1"/>
//                                 </svg>
//                             </Button>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Conditionally render "No voice found" if no voices are present */}
//                 {/* For demonstration, I'm keeping the 'hghg' entry always visible as per your request.
//                     If you had a `voices` array, you would use:
//                     `{voices.length === 0 && (` ... No voice found content ... `)}`
//                 */}
//             </main>

//             {/* Dialog for Create or Clone - UNCHANGED */}
//             <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
//                 <DialogContent className="w-full max-w-[90%] md:max-w-lg p-0 bg-white">
//                     <DialogHeader className="p-4 border-b">
//                         <div className="flex items-center justify-between">
//                             <div className="flex items-center gap-3">
//                                 <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
//                                     <svg viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-800">
//                                         <path d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
//                                         <path d="M16.603 6.786a9.078 9.078 0 100 15.56" stroke="currentColor" strokeWidth="2.1875" strokeLinecap="round" strokeDasharray="0 4.68" />
//                                     </svg>
//                                 </div>
//                                 <DialogTitle className="text-lg font-bold text-gray-900">Add a new voice</DialogTitle>
//                             </div>
//                             <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
//                                 <X className="w-4 h-4 text-gray-500" />
//                             </Button>
//                         </div>
//                     </DialogHeader>

//                     <div className="p-4 space-y-4">
//                         {/* ... voice design cards go here ... - UNCHANGED */}
//                         <div className="border border-red-200 rounded-xl p-4 bg-red-50/30">
//                             <div className="flex items-start space-x-3">
//                                 <div className="flex-1">
//                                     <div className="flex items-center justify-between mb-2">
//                                         <div className="flex items-center space-x-2">
//                                             <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"
//                                                 className="w-5 h-5"><path d="M9.672 16.392a6.484 6.484 0 11.053-12.497" stroke="currentColor" strokeWidth="1.5625" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0 3.34"></path>
//                                                 <path d="M9.501 7a.5.5 0 01.5-.5h3.25a.5.5 0 010 1h-3.25a.5.5 0 01-.5-.5zM10 8.5a.5.5 0 000 1h1.501a.5.5 0 000-1H10zM17.276 7a1 1 0 00-1.415 0l-4.214 4.214a.5.5 0 00-.146.354V13.5a.5.5 0 00.5.5h1.932a.5.5 0 00.354-.146l4.214-4.214a1 1 0 000-1.415L17.276 7z" fill="currentColor"></path></svg>
//                                             <span className="font-medium text-gray-900">Voice Design</span>
//                                         </div>
//                                         <button className="flex bg-gray-100 text-gray-800 font-semibold text-xs px-2 py-1 rounded-2xl">
//                                             New for
//                                             <div className="bg-gray-100 outline rounded-2xl text-black text-[9px] px-2 py-0.5 ml-0.5 font-bold">V3</div>
//                                         </button>
//                                     </div>
//                                     <p className="text-sm text-gray-600 mb-2">
//                                         Design an entirely new voice from a text prompt.
//                                     </p>
//                                     <button className="flex bg-gray-100 text-gray-900 font-semibold text-xs px-3 py-1 rounded-2xl">
//                                         Less than a minute
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Instant Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-400"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             d="M15 5.2c0-.741-.961-1.033-1.373-.415l-4.033 6.049A.75.75 0 0010.218 12h2.783v2.8c0 .741.962 1.033 1.374.415l4.033-6.049A.75.75 0 0017.784 8H15V5.2z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Instant Voice Clone</span>
//                                 </div>
//                                 <p className="text-gray-500 text-sm mb-3">Clone your voice with only 10 seconds of audio.</p>
//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     2 minutes
//                                 </span>
//                             </div>
//                             <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Starter plan to use Instant Voice Cloning
//                                 </span>
//                                 <button className="ml-auto text-sm px-4 py-1 bg-white border border-gray-200 rounded-lg font-semibold hover:bg-gray-100">
//                                     Subscribe
//                                 </button>
//                             </div>
//                         </div>

//                         {/* Professional Voice Clone Option */}
//                         <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
//                             <div className="p-4">
//                                 <div className="flex items-center space-x-2 mb-1">
//                                     <svg
//                                         viewBox="0 0 20 20"
//                                         fill="none"
//                                         xmlns="http://www.w3.org/2000/svg"
//                                         className="w-4 h-4 text-gray-500"
//                                     >
//                                         <path
//                                             d="M9.672 16.392a6.484 6.484 0 11.053-12.497"
//                                             stroke="currentColor"
//                                             strokeWidth="1.5625"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                             strokeDasharray="0 3.34"
//                                         />
//                                         <path
//                                             fillRule="evenodd"
//                                             clipRule="evenodd"
//                                             d="M13.234 5.35a1.015 1.015 0 011.532 0l.68.781a.015.015 0 00.013.005l1.023-.162a1.015 1.015 0 011.174.985l.018 1.035c0 .005.003.01.007.013l.888.533c.529.318.654 1.03.266 1.51l-.652.804a.015.015 0 00-.002.014l.337.98c.201.583-.16 1.21-.766 1.327l-1.017.197a.015.015 0 00-.011.01l-.371.966c-.22.576-.9.824-1.44.524l-.906-.502a.015.015 0 00-.014 0l-.906.502c-.54.3-1.22.052-1.44-.524l-.37-.966a.015.015 0 00-.012-.01l-1.017-.197a1.015 1.015 0 01-.766-1.328l.337-.979a.015.015 0 00-.002-.014l-.652-.805a1.015 1.015 0 01.266-1.509l.888-.533a.015.015 0 00.007-.013l.018-1.035a1.015 1.015 0 011.174-.985l1.023.162c.005 0 .01-.001.014-.005l.679-.782zm2.37 4.254a.5.5 0 10-.708-.708L13.5 10.293l-.396-.397a.5.5 0 10-.708.708l.574.573a.75.75 0 001.06 0l1.574-1.573z"
//                                             fill="currentColor"
//                                         />
//                                     </svg>
//                                     <span className="font-medium text-gray-600">Professional Voice Clone</span>
//                                     <Info className="h-4 w-4 text-gray-400" />
//                                 </div>

//                                 <p className="text-gray-600 text-sm mb-3">
//                                     Create the most realistic digital replica of your voice. Requires at least 30 minutes of clean audio.
//                                 </p>

//                                 <span className="inline-block bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
//                                     5 minutes
//                                 </span>
//                             </div>

//                             <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
//                                 <Lock className="h-4 w-4 text-gray-500" />
//                                 <span className="text-sm text-gray-600">
//                                     You need to be on at least the Creator plan to use Professional Voice Cloning
//                                 </span>
//                             </div>
//                         </div>
//                     </div>
//                 </DialogContent>
//             </Dialog>
//         </div>
//     );
// };

// export default VoiceManagement;

"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
    AudioLines,
    LoaderCircle,
    FileUp,
    ArrowDownNarrowWide,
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
    Lock,
    Info,
    Bell,
    User2
} from "lucide-react";

// Document upload icon
const DocumentUploadIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <path d="M12 17v-6"></path>
        <path d="M9.5 14.5l2.5-2.5 2.5 2.5"></path>
    </svg>
);

const VoiceManagement = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="w-full px-4 md:px-6 py-6 md:py-8">
            {/* Navigation */}
            <nav className="mb-4">
                <div className="hidden md:flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-gray-700">
                        <div className="flex items-center gap-1 hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
                            <AudioLines className="w-5 h-5" />
                            <span className="text-sm font-medium">Explore</span>
                        </div>
                        <div className="text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">My Voices</div>
                        <div className="text-sm md:text-base text-gray-700 font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">Default Voices</div>
                        <div className="flex items-center gap-1 text-sm md:text-base font-medium hover:bg-gray-100 p-2 rounded-xl cursor-pointer">
                            <span>Collections</span>
                            <ChevronDown className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <LoaderCircle className="w-5 h-5" />
                            <span className="hidden sm:inline">1 / 3 slots used</span>
                        </div>
                        <Button variant="ghost" size="sm" className="border border-gray-400 text-sm">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            Feedback
                        </Button>
                    </div>
                </div>

                {/* Mobile Tab */}
                <div className="md:hidden w-full mb-4">
                    <button className="w-full bg-black text-white font-medium py-2 rounded-2xl text-center text-sm">
                        My Voices
                    </button>
                </div>
            </nav>

            {/* Search and Filters */}
            <div className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-2 w-full">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <FileUp className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 cursor-pointer" />

                        <Input
                            placeholder="Search My Voices..."
                            className="pl-10 pr-4 h-10 rounded-xl md:rounded-lg w-full"
                        />
                    </div>

                    {/* Mobile Filter Buttons */}
                    <div className="flex items-center gap-2 md:hidden">
                        <Button variant="outline" size="icon" className="h-10 w-10 border border-gray-300 rounded-lg">
                            <ListFilter className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="icon" className="h-10 w-10 border border-gray-300 rounded-lg">
                            <ArrowDownNarrowWide className="w-4 h-4" />
                        </Button>
                    </div>

                {/* Desktop Buttons */}
                    {/* <Button variant="ghost" size="icon" className="h-10 w-10 border border-gray-300 rounded-lg hidden md:flex">
                        <DocumentUploadIcon />
                    </Button>     */}
                    <Button variant="ghost" size="sm" className="hidden md:flex border border-gray-300">
                        <ArrowDownNarrowWide className="w-4 h-4 mr-1" />
                        Latest
                    </Button>
                    <Button variant="ghost" size="sm" className="hidden md:flex border border-gray-300">
                        <ListFilter className="w-4 h-4 mr-1" />
                        Filters
                    </Button>
                </div>

                {/* Desktop Only Button */}
                <div className="hidden md:block">
                    <Button
                        onClick={() => setIsModalOpen(true)}
                        className=" w-full text-md bg-gradient-to-r from-blue-600 to-gray-900 text-white rounded-xl px-8 py-2 hover:from-blue-500 hover:to-gray-800 flex items-center gap-2  md:w-auto"
                    >
                         <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="z-1 shrink-0 mr-[-12.5px] transition-all"><g clip-path="url(#clip0_1434_690)"><path d="M6.86108 2.10788C7.61341 1.96122 8.38697 1.96122 9.1393 2.10788C9.50068 2.17833 9.85076 1.94248 9.92121 1.58109C9.99166 1.2197 9.7558 0.869629 9.39442 0.79918C8.4736 0.619674 7.52678 0.619674 6.60596 0.79918C6.24458 0.869629 6.00873 1.2197 6.07917 1.58109C6.14962 1.94248 6.4997 2.17833 6.86108 2.10788Z" fill="white"></path><path d="M12.1069 1.92127C11.8019 1.71503 11.3874 1.79511 11.1812 2.10012C10.975 2.40513 11.055 2.81957 11.36 3.02581C11.9971 3.45652 12.5448 4.0063 12.9731 4.6449C13.1782 4.95068 13.5924 5.03229 13.8982 4.82719C14.2039 4.62209 14.2856 4.20794 14.0805 3.90217C13.5564 3.12087 12.8862 2.44823 12.1069 1.92127Z" fill="white"></path><path d="M14.4193 6.07917C14.7807 6.00873 15.1307 6.24458 15.2012 6.60596C15.3807 7.52678 15.3807 8.4736 15.2012 9.39442C15.1307 9.7558 14.7807 9.99166 14.4193 9.92121C14.0579 9.85076 13.822 9.50068 13.8925 9.1393C14.0391 8.38697 14.0391 7.61341 13.8925 6.86108C13.822 6.4997 14.0579 6.14962 14.4193 6.07917Z" fill="white"></path><path d="M14.0791 12.1069C14.2853 11.8019 14.2052 11.3874 13.9002 11.1812C13.5952 10.975 13.1808 11.055 12.9745 11.36C12.5438 11.9971 11.994 12.5448 11.3554 12.9731C11.0497 13.1782 10.968 13.5924 11.1731 13.8982C11.3782 14.2039 11.7924 14.2856 12.0982 14.0805C12.8795 13.5564 13.5521 12.8862 14.0791 12.1069Z" fill="white"></path><path d="M6.07915 14.4194C6.14953 14.058 6.49955 13.8221 6.86095 13.8925C7.61338 14.039 8.387 14.039 9.13943 13.8925C9.50083 13.8221 9.85085 14.058 9.92123 14.4194C9.99161 14.7808 9.75569 15.1308 9.39429 15.2012C8.47354 15.3805 7.52684 15.3805 6.60609 15.2012C6.24469 15.1308 6.00877 14.7808 6.07915 14.4194Z" fill="white"></path><path d="M3.02719 11.3554C2.82209 11.0497 2.40795 10.968 2.10217 11.1731C1.7964 11.3782 1.71479 11.7924 1.91989 12.0982C2.44395 12.8795 3.1141 13.5521 3.89345 14.0791C4.19847 14.2853 4.61291 14.2052 4.81914 13.9002C5.02538 13.5952 4.9453 13.1808 4.64029 12.9745C4.00328 12.5438 3.45554 11.994 3.02719 11.3554Z" fill="white"></path><path d="M1.58109 6.07917C1.94248 6.14962 2.17833 6.4997 2.10788 6.86108C1.96122 7.61341 1.96122 8.38697 2.10788 9.1393C2.17833 9.50068 1.94248 9.85076 1.58109 9.92121C1.2197 9.99166 0.869629 9.7558 0.79918 9.39442C0.619674 8.4736 0.619674 7.52678 0.79918 6.60596C0.869629 6.24458 1.2197 6.00873 1.58109 6.07917Z" fill="white"></path><path d="M4.6449 3.02719C4.95068 2.82209 5.03229 2.40795 4.82719 2.10217C4.62209 1.7964 4.20794 1.71479 3.90217 1.91989C3.12087 2.44395 2.44823 3.1141 1.92127 3.89345C1.71503 4.19847 1.79511 4.61291 2.10012 4.81914C2.40513 5.02538 2.81957 4.9453 3.02581 4.64029C3.45652 4.00328 4.0063 3.45554 4.6449 3.02719Z" fill="white"></path></g><defs><clipPath id="clip0_1434_690"><rect width="16" height="16" fill="white"></rect></clipPath></defs></svg>
                         <img className='w-5 realtive right-5.5' src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75" alt="" />
                        Create or Clone a Voice
                    </Button>
                </div>
            </div>

            {/* My Voices List */}
            <main>
                <h1 className="text-2xl font-bold text-gray-900 mb-4">My Voices</h1>
                <div className="grid grid-cols-1 gap-4">
                    <div className="flex items-center justify-between p-4 bg-white  rounded-xl hover:bg-gray-50">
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
            <div className="md:hidden sticky bottom-5 flex justify-center mt-10 z-10 px-5">
                <Button
                    onClick={() => setIsModalOpen(true)}
                    className="text-xs py-2 px-3 bg-gradient-to-r from-blue-600 to-gray-900 text-white rounded-xl hover:from-blue-500 hover:to-gray-800 flex items-center gap-1"
                >
                    <img
                        className="w-4 h-4"
                        src="https://elevenlabs.io/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Forb.61b0f196.png&w=32&q=75"
                        alt="icon"
                    />
                    Create or Clone a Voice
                </Button>
            </div>



            {/* Modal */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Create or Clone a Voice</DialogTitle>
                    </DialogHeader>
                    {/* Modal content goes here */}
                    <DialogContent className="w-full max-w-[90%] md:max-w-lg p-0 bg-white">
                        <DialogHeader className="p-4 border-b">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                                        <svg viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-800">
                                            <path d="M22.006 7.5a11.011 11.011 0 012.494 7c0 2.659-.936 5.098-2.494 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M16.603 6.786a9.078 9.078 0 100 15.56" stroke="currentColor" strokeWidth="2.1875" strokeLinecap="round" strokeDasharray="0 4.68" />
                                        </svg>
                                    </div>
                                    <DialogTitle className="text-lg font-bold text-gray-900">Add a new voice</DialogTitle>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)}>
                                    <X className="w-4 h-4 text-gray-500" />
                                </Button>
                            </div>
                        </DialogHeader>

                        <div className="p-4 space-y-4">
                            {/* ... voice design cards go here ... - UNCHANGED */}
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
                                            <button className="flex bg-gray-100 text-gray-800 font-semibold text-xs px-2 py-1 rounded-2xl">
                                                New for
                                                <div className="bg-gray-100 outline rounded-2xl text-black text-[9px] px-2 py-0.5 ml-0.5 font-bold">V3</div>
                                            </button>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-2">
                                            Design an entirely new voice from a text prompt.
                                        </p>
                                        <button className="flex bg-gray-100 text-gray-900 font-semibold text-xs px-3 py-1 rounded-2xl">
                                            Less than a minute
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Instant Voice Clone Option */}
                            <div className="w-full max-w-md border border-gray-200 rounded-xl overflow-hidden text-sm text-gray-800">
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

                                <div className="flex items-center gap-2 bg-gray-50 border-t border-gray-200 px-4 py-3">
                                    <Lock className="h-4 w-4 text-gray-500" />
                                    <span className="text-sm text-gray-600">
                                        You need to be on at least the Creator plan to use Professional Voice Cloning
                                    </span>
                                </div>
                            </div>
                        </div>
                    </DialogContent>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default VoiceManagement;
