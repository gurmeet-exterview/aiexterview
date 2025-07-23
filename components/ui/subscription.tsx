// components/ui/subscription.tsx
"use client";

import { JSX } from 'react';
import Faq from "@/components/subscription/faq";
import Subheader from "@/components/subscription/subheader";
import Subscriptiondata from "@/components/subscription/subscriptiondata";
import { BookText, MessageCircle, Settings } from "lucide-react";

interface SubProps {
    isCollapsed: boolean; // Required for header positioning
}

export default function Sub({ isCollapsed }: SubProps): JSX.Element {
    const showHeaderWithExtraMargin = false; // Currently hardcoded to false

    // Calculate dynamic styles for the fixed header
    const sidebarCollapsedWidth = '64px'; // Tailwind w-16 is 64px
    const sidebarExpandedWidth = '256px'; // Tailwind w-64 is 256px

    const headerLeft = isCollapsed ? sidebarCollapsedWidth : sidebarExpandedWidth;
    const headerWidth = isCollapsed ? `calc(100% - ${sidebarCollapsedWidth})` : `calc(100% - ${sidebarExpandedWidth})`;
    const headerMarginTopClass = showHeaderWithExtraMargin ? "mt-10" : "mt-0";

    // Define headerHeight accurately.
    // IMPORTANT: If '--eleven-header-height' is truly defined via CSS (e.g., in global.css or a root style),
    // and its value is, say, 64px, then this 'headerHeight' constant should reflect that for JS calculations.
    // If it's something else, adjust this value.
    const headerHeight = 64; // **Assumed value for '--eleven-header-height' in pixels**
    const extraMarginHeight = 40; // 2.5rem = 40px

    // This is the crucial part: Calculate the top padding needed for the main content
    const calculatedPaddingTop = showHeaderWithExtraMargin
        ? `${headerHeight + extraMarginHeight}px`
        : `${headerHeight}px`; // This should be 64px if headerHeight is 64

    return (
        <>
            <header
                className={`fixed top-0 z-[10] border-b bg-background/90 backdrop-blur-[8px]
                            transition-[left,width,margin-top] duration-300 ease-in-out p-5
                            ${headerMarginTopClass}`}
                style={{
                    left: headerLeft,
                    width: headerWidth,
                    height: 'var(--eleven-header-height)' // Keep using CSS var here if it's consistently defined
                }}
            >
                <div className="h-[var(--eleven-header-height)] w-full justify-between mx-auto hstack items-center border-b-0 max-w-[calc(105rem)] px-8">
                    <div>
                        <h3 data-testid="page-title" className="font-waldenburg-ht text-lg text-foreground font-semibold">
                            Subscription
                        </h3>
                    </div>
                    {/* <nav className="inline-flex text-subtle border border-subtle items-center justify-center rounded-[10px] bg-none h-9 p-1 border-none"></nav> */}
                    <div className="flex-1"></div>
                    <div className="hstack items-center max-h-full w-fit gap-3">
                        <button
                            type="button"
                            aria-haspopup="dialog"
                            aria-expanded="false"
                            aria-controls="radix-:r3r:"
                            data-state="closed"
                            className="relative inline-flex items-center justify-center cursor-pointer hover:bg-gray-50 whitespace-nowrap font-medium
                             transition-colors duration-75 focus-ring disabled:pointer-events-auto data-[loading='true']:!text-transparent bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 radix-state-open:bg-gray-alpha-50 hover:border-gray-alpha-300 text-foreground shadow-none active:border-gray-300 
                            disabled:bg-background disabled:text-gray-300 radix-state-open:border-gray-alpha-300 h-8 px-2.5 rounded-lg text-xm" >
                            <MessageCircle className="w-4 h-4 text-[inherit] opacity-100 -ml-[3px] mr-[5px]" />
                            Feedback
                        </button>
                        <a
                            target="_blank"
                            className="relative inline-flex items-center justify-center hover:bg-gray-50 whitespace-nowrap font-medium transition-colors duration-75 focus-ring disabled:pointer-events-auto data-[loading='true']:!text-transparent bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 radix-state-open:bg-gray-alpha-50 hover:border-gray-alpha-300 text-foreground shadow-none active:border-gray-alpha-300 disabled:bg-background disabled:text-gray-300 radix-state-open:border-gray-alpha-300 h-8 px-2.5 rounded-lg text-xm w-full"
                            href="/docs/introduction"
                        >
                            <BookText className="w-4 h-4 text-[inherit] opacity-100 -ml-[3px] mr-[5px]" />
                            Documentation
                        </a>
                        <div className="hstack items-center gap-3 ">
                            <button className="inline-flex justify-center hover:bg-gray-50 cursor-pointer  whitespace-nowrap font-medium transition-colors duration-75 focus-ring disabled:pointer-events-auto data-[loading='true']:!text-transparent bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 radix-state-open:bg-gray-alpha-50 hover:border-gray-alpha-300 text-foreground shadow-none active:border-gray-alpha-300 disabled:bg-background disabled:text-gray-300 radix-state-open:border-gray-alpha-300 px-2.5 rounded-lg text-xm group relative hstack items-center gap-1.5 h-8 ps-2 w-full">
                                <div className="hstack">
                                    <div className="rounded-full w-5 h-5 min-w-5 min-h-5 overflow-hidden bg-gray-solid-100 shrink-0">
                                        <img
                                            alt="Ask El"
                                            loading="lazy"
                                            width="20"
                                            height="20"
                                            decoding="async"
                                            data-nimg="1"
                                            src="/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Fel-orb.13ecf279.png&w=48&q=75"
                                            style={{ color: 'transparent' }}
                                        />
                                    </div>
                                    <div className="rounded-full w-5 h-5 min-w-5 min-h-5 overflow-hidden bg-gray-100 -ml-2 border-2 border-background shrink-0">
                                        <img
                                            alt="Gurmeet Singh"
                                            loading="lazy"
                                            width="20"
                                            height="20"
                                            decoding="async"
                                            data-nimg="1"
                                            src="https://via.placeholder.com/20"
                                            style={{ color: 'transparent' }}
                                        />
                                    </div>
                                </div>
                                <div className="mr-1">Talk to El</div>
                            </button>
                        </div>
                        <button className="relative inline-flex items-center justify-center hover:bg-gray-50 cursor-pointer whitespace-nowrap font-medium transition-colors duration-75 focus-ring disabled:pointer-events-auto data-[loading='true']:!text-transparent bg-background border border-gray-alpha-200 hover:bg-gray-alpha-50 active:bg-gray-alpha-50 radix-state-open:bg-gray-alpha-50 hover:border-gray-alpha-300 text-foreground shadow-none active:border-gray-alpha-300 disabled:bg-background disabled:text-gray-300 radix-state-open:border-gray-alpha-300 h-8 px-2.5 rounded-lg text-xm">
                            <Settings className="w-4 h-4 text-[inherit] opacity-100 -ml-[3px] mr-[5px]" />
                            Manage subscription
                        </button>
                    </div>
                </div>
            </header>

            <main
                className="flex-1"
                style={{ paddingTop: calculatedPaddingTop }} // This applies the correct padding
            >
                <Subheader />
                <Subscriptiondata />
                <Faq />
            </main>
        </>
    );
}
