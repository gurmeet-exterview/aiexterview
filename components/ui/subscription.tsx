
"use client";

import { JSX, useState, useRef, useEffect } from "react";
import Faq from "@/components/subscription/faq";
import Subheader from "@/components/subscription/subheader";
import Subscriptiondata from "@/components/subscription/subscriptiondata";
import { BookText, MessageCircle, Settings } from "lucide-react";
import PlanDetails from "../subscription/PlanFeaturesMobile";
import { cn } from "@/lib/utils";

interface SubProps {
  isCollapsed: boolean;
}

export default function Sub({ isCollapsed }: SubProps): JSX.Element {
  const sidebarCollapsedWidth = "64px";
  const sidebarExpandedWidth = "256px";

  const headerLeft = isCollapsed ? sidebarCollapsedWidth : sidebarExpandedWidth;
  const headerWidth = isCollapsed
    ? `calc(100% - ${sidebarCollapsedWidth})`
    : `calc(100% - ${sidebarExpandedWidth})`;

  const plans = ["Free", "Starter", "Creator", "Pro", "Scale", "Business", "Enterprise"];
  const [selectedPlanName, setSelectedPlanName] = useState("Free");

  const faqRef = useRef<HTMLDivElement>(null);
  const selectorRef = useRef<HTMLDivElement>(null);

  const [isStuckToBottom, setIsStuckToBottom] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const faqSection = faqRef.current;
      const selector = selectorRef.current;

      if (faqSection && selector) {
        const faqTop = faqSection.getBoundingClientRect().top;
        const selectorHeight = selector.offsetHeight;

        if (faqTop <= window.innerHeight - selectorHeight) {
          setIsStuckToBottom(false);
        } else {
          setIsStuckToBottom(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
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
            <button className="inline-flex items-center gap-2 px-2.5 h-8 text-sm font-medium text-foreground bg-background border border-gray-alpha-200 rounded-lg hover:bg-gray-alpha-50 hover:border-gray-alpha-300 transition-colors">
              <div className="flex items-center -space-x-2">
                <img
                  src="/app_assets/image_assets/_next/image?url=%2Fapp_assets%2F_next%2Fstatic%2Fmedia%2Fel-orb.13ecf279.png&w=48&q=75"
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

      <main className="relative flex-1 pt-0 md:pt-[10px]">
        <Subheader />
        <Subscriptiondata />
        <div className="md:hidden">
          <PlanDetails />
        </div>
        {/* FAQ with ref */}
        <Faq ref={faqRef} />
      </main>

      {/* Mobile Plan Selector */}
      <div
        ref={selectorRef}
        className={cn(
          "z-50 bg-white dark:bg-gray-800 border-t dark:border-gray-700 shadow-md flex flex-col items-center justify-center md:hidden px-4 py-4 space-y-4 transition-all duration-300",
          isStuckToBottom
            ? "fixed bottom-0 left-0 right-0"
            : "absolute left-0 right-0"
        )}
        style={
          !isStuckToBottom && faqRef.current && selectorRef.current
            ? {
                top: `${
                  faqRef.current.offsetTop -
                  (selectorRef.current?.offsetHeight || 0)
                }px`,
              }
            : {}
        }
      >
        <div className="w-full flex items-center space-x-2 overflow-x-auto custom-scrollbar-hidden">
          <style jsx>{`
            .custom-scrollbar-hidden::-webkit-scrollbar {
              display: none;
            }
            .custom-scrollbar-hidden {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
          {plans.map((plan) => (
            <button
              key={plan}
              onClick={() => setSelectedPlanName(plan)}
              className={cn(
                "flex-shrink-0 px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-colors duration-200",
                selectedPlanName === plan
                  ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                  : "bg-white text-gray-700 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
            >
              {plan}
            </button>
          ))}
        </div>

        <button className="py-2 w-full rounded-lg bg-black text-white text-sm font-medium whitespace-nowrap hover:bg-gray-800 dark:bg-gray-50 dark:text-black dark:hover:bg-gray-200 transition-colors duration-200">
          Subscribe
        </button>
      </div>
    </>
  );
}
