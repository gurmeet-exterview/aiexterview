"use client"

import * as React from "react";
import { useState } from "react";
// Import the specific icons you are using from lucide-react
import { Settings, ArrowLeft, ArrowRight, ChevronRightCircle, ChevronLeft, ChevronLeftIcon, ChevronRightIcon, BookText, MessageCircle } from "lucide-react";
import Customprogressbar from "./customprogressbar";

export default function Subheader() {
    const [isYearlyBilling, setIsYearlyBilling] = useState(false);

    const handleToggleBilling = () => {
        setIsYearlyBilling(prev => !prev);
    };

    return (
        <>
            <div className="w-full mt-4 p-4 relative z-[1]">
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                    <div className="lg:col-span-2">
                        <p className="text-foreground font-normal text-2xl md:text-base">
                            There are
                            <span className="inline-block align-middle -translate-y-[1px]">
                                <div className="flex" style={{ opacity: 1 }}>
                                    <Customprogressbar progress={75} />
                                </div>
                            </span>
                            10,000 credits remaining on your
                            <div className="inline-flex items-center text-xs px-2.5 h-6 rounded-full font-medium transition-colors whitespace-nowrap focus-ring  border-transparent bg-gray-100  text-foreground mx-0.5 max-md:text-lg max-md:h-[1.9rem]">
                                Free
                            </div>
                            plan
                        </p>
                        <p className="text-gray-500 font-semibold text-lg md:text-sm">Your credits reset on 3rd Apr</p>
                        <div className="lg:col-span-1 flex flex-col justify-between items-start">
                            <div className="flex flex-wrap items-center justify-between w-full mb-4 text-sm">
                                <p className="text-gray-500 font-semibold text-lg md:text-sm">
                                    Subscribe for more credits and full access to all features
                                </p>
                                {/* Wrap right-aligned content in a div */}
                                <div className="flex items-center ml-auto gap-2">
                                    <span className="text-sm text-foreground font-normal">
                                        Billed monthly
                                    </span>
                                    <label htmlFor="billing-toggle" className="flex items-center cursor-pointer">
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                id="billing-toggle"
                                                className="sr-only"
                                                checked={isYearlyBilling}
                                            // onChange={handleBillingToggle}
                                            />
                                            <div className="block bg-gray-300 w-9 h-5 rounded-full"></div>
                                            <div
                                                className={`dot absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition ${isYearlyBilling ? 'translate-x-full bg-blue-600' : ''
                                                    }`}
                                            ></div>
                                        </div>
                                    </label>
                                    <span className="text-sm text-foreground font-normal">
                                        Billed yearly
                                    </span>
                                    <span className="items-center text-xs px-2.5 h-6 rounded-full font-medium transition-colors whitespace-nowrap focus-ring border border-transparent bg-green-100 text-green-950 hidden md:flex">
                                        2 months free
                                    </span>
                                    <span>
                                        <div className="flex justify-end w-full space-x-2 mt-auto">
                                            <button className="p-2 rounded-full bg-white border border-gray-300 cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400">
                                                <ChevronLeftIcon className="w-6 h-6 text-gray-600" />
                                            </button>
                                            <button className="p-2 rounded-full bg-white border border-gray-300 cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400">
                                                <ChevronRightIcon className="w-6 h-6 text-gray-600" />
                                            </button>
                                        </div>
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            aria-haspopup="dialog"
                            aria-expanded="false"
                            aria-controls="radix-:re0:"
                            data-state="closed"
                            className="relative inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors duration-75 focus-ring 
                            disabled:pointer-events-auto data-[loading='true']:!text-transparent bg-background border 
                            border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 radix-state-open:bg-gray-alpha-50 
                            hover:border-gray-alpha-300 text-foreground shadow-none active:border-gray-alpha-300 disabled:bg-background disabled:text-gray-300 radix-state-open:border-gray-alpha-300 h-8 px-2.5 rounded-lg text-xm"
                        >
                            <Settings className="w-4 h-4 text-[inherit] opacity-100 -ml-[3px] mr-[5px]" />
                            Manage subscription
                        </button>
                    </div>


                </div>
            </div>
        </>
    );
}