// components/ui/subscription.tsx
// "use client";

// import { JSX } from 'react';
// import Faq from "@/components/subscription/faq";
// import Subheader from "@/components/subscription/subheader";
// import Subscriptiondata from "@/components/subscription/subscriptiondata";
// import { BookText, MessageCircle, Settings } from "lucide-react";
// import { PlanFeaturesMobile } from '../subscription/PlanFeaturesMobile';

// interface SubProps {
//   isCollapsed: boolean; // Required for header positioning
// }

// export default function Sub({ isCollapsed }: SubProps): JSX.Element {
//   const showHeaderWithExtraMargin = false; // Currently hardcoded to false

//   // Calculate dynamic styles for the fixed header
//   const sidebarCollapsedWidth = '64px'; // Tailwind w-16 is 64px
//   const sidebarExpandedWidth = '256px'; // Tailwind w-64 is 256px

//   const headerLeft = isCollapsed ? sidebarCollapsedWidth : sidebarExpandedWidth;
//   const headerWidth = isCollapsed ? `calc(100% - ${sidebarCollapsedWidth})` : `calc(100% - ${sidebarExpandedWidth})`;
//   const headerMarginTopClass = showHeaderWithExtraMargin ? "mt-10" : "mt-0";

//   // Define headerHeight accurately.
//   // IMPORTANT: If '--eleven-header-height' is truly defined via CSS (e.g., in global.css or a root style),
//   // and its value is, say, 64px, then this 'headerHeight' constant should reflect that for JS calculations.
//   // If it's something else, adjust this value.
//   const headerHeight = 64; // **Assumed value for '--eleven-header-height' in pixels**
//   const extraMarginHeight = 40; // 2.5rem = 40px

//   // This is the crucial part: Calculate the top padding needed for the main content
//   const calculatedPaddingTop = showHeaderWithExtraMargin
//     ? `${headerHeight + extraMarginHeight}px`
//     : `${headerHeight}px`; // This should be 64px if headerHeight is 64
//      const plans = ["Free", "Starter", "Creator", "Pro", "Scale", "Business", "Enterprise"];

//   return (
//     <>
//       <header
//         className={`fixed top-0 z-[10] w-full border-b bg-background/90 backdrop-blur-[8px]
//     transition-[left,width,margin-top] duration-300 ease-in-out p-4 sm:p-5`}
//         style={{
//           left: headerLeft,
//           width: headerWidth,
//           height: 'var(--eleven-header-height)',
//         }}
//       >
//         <div className="max-w-[105rem] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8">
//           {/* Title */}
//           <h3
//             data-testid="page-title"
//             className="text-lg font-semibold text-foreground font-waldenburg-ht"
//           >
//             Subscription
//           </h3>

//           {/* Right side actions */}
//           <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto">
//             <button
//               type="button"
//               className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300 active:bg-gray-alpha-50 active:border-gray-alpha-300"
//             >
//               <MessageCircle className="w-4 h-4 mr-1" />
//               Feedback
//             </button>

//             <a
//               href="/docs/introduction"
//               target="_blank"
//               className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300 active:bg-gray-alpha-50 active:border-gray-alpha-300"
//             >
//               <BookText className="w-4 h-4 mr-1" />
//               Documentation
//             </a>

//             <button className="inline-flex items-center gap-2 px-2.5 h-8 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg hover:bg-gray-alpha-50 hover:border-gray-alpha-300 transition-colors">
//               <div className="flex items-center -space-x-2">
//                 <img
//                   src="/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Fel-orb.13ecf279.png&w=48&q=75"
//                   alt="Ask El"
//                   className="w-5 h-5 rounded-full bg-gray-100"
//                 />
//                 <img
//                   src="https://via.placeholder.com/20"
//                   alt="Gurmeet Singh"
//                   className="w-5 h-5 rounded-full border-2 border-background"
//                 />
//               </div>
//               <span className="hidden xs:inline">Talk to El</span>
//             </button>

//             <button className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg hover:bg-gray-alpha-50 hover:border-gray-alpha-300 transition-colors">
//               <Settings className="w-4 h-4 mr-1" />
//               <span className="hidden sm:inline">Manage subscription</span>
//             </button>
//           </div>
//         </div>
//       </header>



//       <main
//         className="flex-1"
//         style={{ paddingTop: calculatedPaddingTop }} // This applies the correct padding
//       >
//         <Subheader />
//         <Subscriptiondata />
//         <PlanFeaturesMobile />

//         {/* Bottom Plan Selector — Mobile Only */}
//       <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow-md flex flex-col items-center justify-center md:hidden px-2 py-2 space-y-2">
      
//       {/* Scrollable Plans Row */}
//       <div className="w-full flex items-center space-x-2 overflow-x-auto scrollbar-hide">
//         {plans.map((plan) => (
//           <button
//             key={plan}
//             className="flex-shrink-0 px-4 py-1 rounded-full border text-sm font-medium whitespace-nowrap
//               bg-black text-white border-black"
//           >
//             {plan}
//           </button>
//         ))}
//       </div>

//       {/* Subscribe Button Below */}
//       <button
//         className=" py-1 w-full  rounded-lg bg-gray-300 text-white text-sm font-medium whitespace-nowrap hover:bg-black"
//       >
//         Subscribe
//       </button>
//     </div>
        
//         <Faq />
//       </main>
//     </>
//   );
// }

// new code 
// "use client";

// import { JSX } from 'react';
// import React, { useRef } from 'react'; 
// import Faq from "@/components/subscription/faq";
// import Subheader from "@/components/subscription/subheader";
// import Subscriptiondata from "@/components/subscription/subscriptiondata";
// import { BookText, MessageCircle, Settings } from "lucide-react";
// import PlanDetails from '../subscription/PlanFeaturesMobile';

// interface SubProps {
//   isCollapsed: boolean; // Required for header positioning
//   isMobileOpen : boolean;
// }

// export default function Sub({ isCollapsed, isMobileOpen }: SubProps): JSX.Element {
//   const sidebarCollapsedWidth = "64px";
//   const sidebarExpandedWidth = "256px";

//   const headerLeft = isCollapsed ? sidebarCollapsedWidth : sidebarExpandedWidth;
//   const headerWidth = isCollapsed
//     ? `calc(100% - ${sidebarCollapsedWidth})`
//     : `calc(100% - ${sidebarExpandedWidth})`;

//   return (
//     <>
//       <header
//         className={`hidden md:block fixed top-0 z-[10] w-full border-b bg-background/90 backdrop-blur-[8px] transition-[left,width,margin-top] duration-300 ease-in-out p-4 sm:p-5`}
//         style={{
//           left: headerLeft,
//           width: headerWidth,
//           height: "var(--eleven-header-height)",
//         }}
//       >
//         <div className="max-w-[105rem] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8">
//           <h3 className="text-lg font-semibold text-foreground font-waldenburg-ht">
//             Subscription
//           </h3>
//           <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto">
//             <button
//               type="button"
//               className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300 active:bg-gray-alpha-50 active:border-gray-alpha-300"
//             >
//               <MessageCircle className="w-4 h-4 mr-1" />
//               Feedback
//             </button>
//             <a
//               href="/docs/introduction"
//               target="_blank"
//               className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300 active:bg-gray-alpha-50 active:border-gray-alpha-300"
//             >
//               <BookText className="w-4 h-4 mr-1" />
//               Documentation
//             </a>
//             <button className="inline-flex items-center gap-2 px-2.5 h-8 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg hover:bg-gray-alpha-50 hover:border-gray-alpha-300 transition-colors">
//               <div className="flex items-center -space-x-2">
//                 <img
//                   src=""
//                   alt="Ask El"
//                   className="w-5 h-5 rounded-full bg-gray-100"
//                 />
//                 <img
//                   src="https://via.placeholder.com/20"
//                   alt="Gurmeet Singh"
//                   className="w-5 h-5 rounded-full border-2 border-background"
//                 />
//               </div>
//               <span className="hidden xs:inline">Talk to El</span>
//             </button>
//             <button className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg hover:bg-gray-alpha-50 hover:border-gray-alpha-300 transition-colors">
//               <Settings className="w-4 h-4 mr-1" />
//               <span className="hidden sm:inline">Manage subscription</span>
//             </button>
//           </div>
//         </div>
//       </header>
//       <main className="relative flex-1 pt-10 md:pt-[10px]">
//   <Subheader />
//   <Subscriptiondata />

//   {/* Show PlanDetails only on mobile */}
//   <div className="md:hidden">
//     <PlanDetails />
//   </div>

//   {/* Show FAQ on both mobile and desktop */}
//   <div className=" w-full px-4 md:px-6 mt-10">
//   <Faq />
// </div>

// </main>
//     </>
//   );
// }

// new code 5-aug-25
"use client";

import { JSX } from "react";
import React from "react";
import Faq from "@/components/subscription/faq";
import Subheader from "@/components/subscription/subheader";
import Subscriptiondata from "@/components/subscription/subscriptiondata";
import { BookText, MessageCircle, Settings } from "lucide-react";
import PlanDetails from "../subscription/PlanFeaturesMobile";

interface SubProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
}

export default function Sub({ isCollapsed, isMobileOpen }: SubProps): JSX.Element {
  const sidebarCollapsedWidth = "64px";
  const sidebarExpandedWidth = "256px";

  const headerLeft = isCollapsed ? sidebarCollapsedWidth : sidebarExpandedWidth;
  const headerWidth = isCollapsed
    ? `calc(100% - ${sidebarCollapsedWidth})`
    : `calc(100% - ${sidebarExpandedWidth})`;

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`hidden md:block fixed top-0 z-[10] w-full border-b bg-background/90 backdrop-blur-[8px] transition-[left,width,margin-top] duration-300 ease-in-out p-4 sm:p-5`}
        style={{
          left: headerLeft,
          width: headerWidth,
          height: "var(--eleven-header-height)",
        }}
      >
        <div className="max-w-[105rem] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 px-4 sm:px-8">
          <h3 className="text-lg font-semibold text-foreground font-waldenburg-ht">
            Subscription
          </h3>

          <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto">
            <button
              type="button"
              className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300 active:bg-gray-alpha-50 active:border-gray-alpha-300"
            >
              <MessageCircle className="w-4 h-4 mr-1" />
              Feedback
            </button>

            <a
              href="/docs/introduction"
              target="_blank"
              className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg transition-colors hover:bg-gray-alpha-50 hover:border-gray-alpha-300 active:bg-gray-alpha-50 active:border-gray-alpha-300"
            >
              <BookText className="w-4 h-4 mr-1" />
              Documentation
            </a>

            {/* Talk to El Button */}
            <button className="inline-flex items-center gap-2 px-2.5 h-8 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg hover:bg-gray-alpha-50 hover:border-gray-alpha-300 transition-colors">
              <div className="flex items-center -space-x-2">
                <img
                  src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
                  alt="Ask El"
                  className="w-5 h-5 rounded-full bg-gray-100"
                />
                <img
                  src="https://via.placeholder.com/20"
                  alt="Gurmeet Singh"
                  className="w-5 h-5 rounded-full border-2 border-background"
                />
              </div>
              <span className="hidden xs:inline">Talk to El</span>
            </button>

            <button className="inline-flex items-center justify-center h-8 px-2.5 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg hover:bg-gray-alpha-50 hover:border-gray-alpha-300 transition-colors">
              <Settings className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">Manage subscription</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex-1 pt-10 md:pt-[10px]">
        <Subheader />
        <Subscriptiondata />

        {/* Mobile PlanDetails */}
        <div className="md:hidden">
          <PlanDetails />
        </div>

        {/* FAQ on all views */}
        <div className="w-full px-4 md:px-6 mt-10">
          <Faq />
        </div>
      </main>
    </>
  );
}
