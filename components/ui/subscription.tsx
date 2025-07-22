'use client';
import Subheader from '@/components/subscription/subheader';
import Subscriptiondata from '@/components/subscription/subscriptiondata';
import { CircleCheckBig, Info } from 'lucide-react';
import React, { useState } from 'react';


// Main App Component
const Sub = () => {

    return (
        <>
        <div className='stack box-border pt-[calc(var(--eleven-header-height)+var(--eleven-banner-height))] min-h-[var(--h-screen-dvh)] pb-[calc(var(--eleven-player-height)+var(--eleven-footer-height))]'>
            <main className="relative flex-[1_1_0]">
                <header className="bg-white shadow-sm p-4 md:p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    {/* ElevenLabs Logo/Text */}
                   
                    <h1 className="text-lg md:text-xl font-medium text-gray-800">Subscription</h1>
                </div>
                {/* Right-aligned header links */}
                <nav className="hidden md:flex items-center space-x-6 text-gray-600 text-sm">
                    <a href="#" className="hover:text-blue-600 flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                        </svg>
                        <span>Feedback</span>
                    </a>
                    <a href="#" className="hover:text-blue-600 flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>Documentation</span>
                    </a>
                    <a href="#" className="hover:text-blue-600 flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>Talk to Us</span>
                    </a>
                    <a href="#" className="hover:text-blue-600 flex items-center space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Manage subscription</span>
                    </a>
                </nav>
            </header>
                <div className="stack gap-16 p-5 z-1">
                    <div className="mx-4 md:-mx-5 pl-4 pr-4 md:pl-5 md:pr-5">


                        <Subheader />
                        <Subscriptiondata />
                    </div>
                </div>
            </main>
</div>
        </>
    );
};



export default Sub;