// components/ConversationDashboard.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Info,
  Settings,
  BarChart3,
  Plus,
  Trash,
  GripVertical,
  SettingsIcon,
  ChevronRight,
  ChevronLeft,
  ChartArea,
  CircleCheckBig,
} from "lucide-react";
import { ScrollArea } from "./scroll-area";
import { DialogDescription } from "@radix-ui/react-dialog";
// import { HorizontalScrollbar } from "./horizontalScrollbar"; // Removed this import

interface ConversationDashboardProps {
  isCollapsedSidebar?: boolean;
  sidebarWidth: string;
  alertHeight: string;
}

export default function ConversationDashboard({
  isCollapsedSidebar = false, // Default value
  sidebarWidth,
  alertHeight,
}: ConversationDashboardProps) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [agentFilter, setAgentFilter] = useState("all-agents");
  const [timeFilter, setTimeFilter] = useState("last-month");
  const [selectedMetric, setSelectedMetric] = useState<number | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const metrics = [
    { title: "Number of calls", value: "0" },
    { title: "Average duration", value: "0:00" },
    { title: "Total cost", value: "0", suffix: "credits" },
    { title: "Average cost", value: "0", suffix: "credits/call" },
    { title: "Total LLM cost", value: "$0.00" },
    { title: "Average LLM cost", value: "$0.00", suffix: "/min" },
  ];

  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const scrollAmount = 300;
    if (direction === "left") {
      scrollEl.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      scrollEl.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const updateArrowVisibility = () => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollEl;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft + clientWidth < scrollWidth);
  };

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    updateArrowVisibility(); // On mount

    scrollEl.addEventListener("scroll", updateArrowVisibility);
    window.addEventListener("resize", updateArrowVisibility);

    return () => {
      scrollEl.removeEventListener("scroll", updateArrowVisibility);
      window.removeEventListener("resize", updateArrowVisibility);
    };
  }, []);

  return (
    <div className="w-full bg-gray-50/30 py-3 md:px-20">
      {/* Header */}
      <div>
        <div className="max-w-7xl mx-auto px-3 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center border border-gray-400 py-2 px-3 rounded-3xl space-x-2 font-semibold ">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm text-gray-800">Active calls:</span>
              <span className="text-sm font-bold">0</span>
            </div>

            {/* Settings Dialog */}
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-10 w-10 p-0  hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  <SettingsIcon />
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-[100%] sm:max-w-[500px] p-4 sm:p-6 bg-white border border-gray-200 shadow-xl font-waldenburg-ht overflow-y-auto max-h-[90vh] ">
                <DialogHeader className="pb-4">
                  <DialogTitle className="flex items-center gap-3 text-lg font-semibold text-gray-900 rounded-2xl">
                    <Settings className="h-9 w-9 text-gray-700 border border-gray-50 px-2 rounded-lg" />
                    Dashboard settings
                  </DialogTitle>
                  <DialogDescription className="text-sm text-gray-500 mt-2">
                    Configure custom dashboard charts to better suit your needs.
                  </DialogDescription>
                  
                </DialogHeader>

                <div className="space-y-4">
                  {/* Chart Item */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-2 rounded-xl hover:bg-gray-50 cursor-pointer space-y-2 sm:space-y-0">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-white p-1 rounded text-black">
                        <ChartArea className="w-full h-full bg-white" />
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <div>
                          <p className="font-medium text-gray-900">
                            Overall success rate
                          </p>
                          <p className="text-sm text-gray-500">
                            Conversation success chart
                          </p>
                        </div>

                        <div className="flex items-end gap-2 ml-30">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-10 w-10 p-0 text-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer"
                          >
                            <Trash className="h-3 w-3 text-gray-700" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-10 w-10 p-0 text-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer self-start sm:self-auto"
                          >
                            <GripVertical className="h-7 w-7 text-gray-700" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-t"></div>

                  {/* Add Chart Button */}
                  <button className="w-full">
                    <div
                      className="flex items-center px-2 rounded-xl border border-gray-300
          space-x-2 font-semibold hover:bg-gray-50 text-gray-800 hover:text-gray-900 font-waldenburg-ht w-30 h-9 justify-center sm:justify-start"
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      Add chart
                    </div>
                  </button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-2">
        {/* Workspace Header */}
        <div className="mb-3">
          <p className="text-sm text-gray-500 font-medium mb-1">
            My Workspace
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h5 className="font-waldenburg-ht line-clamp-1 text-2xl md:text-3xl font-bold text-gray-alpha-950 min-h-[30px]">
              Good Morning, Gurmeet
            </h5>

            <div className="flex flex-row ml-45 sm:flex-row  sm:space-x-2  sm:ml-auto gap-2 items-end">
              <Select value={agentFilter} onValueChange={setAgentFilter}>
                <SelectTrigger className="w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
                  <SelectValue placeholder="All agents" />
                </SelectTrigger>
                <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
                  <SelectItem value="all-agents">All agents</SelectItem>
                  <SelectItem value="active-agents">Active agents</SelectItem>
                  <SelectItem value="inactive-agents">
                    Inactive agents
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
                  <SelectValue placeholder="Last month" />
                </SelectTrigger>
                <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
                  <SelectItem value="last-month">Last month</SelectItem>
                  <SelectItem value="last-week">Last week</SelectItem>
                  <SelectItem value="last-3-months">Last 3 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="relative">

          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute sm:flex hidden items-center justify-center cursor-pointer z-20 left-2 top-1/2 -translate-y-1/2 bg-white w-10 h-9 rounded-xl hover:bg-gray-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll("right")}
              className="absolute  sm:flex hidden items-center justify-center cursor-pointer z-10 right-0 top-1/2 -translate-y-1/2 bg-white w-10 h-9 rounded-xl hover:bg-gray-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}

          {/* Scrollable Metrics */}
          <div
            ref={scrollRef}
            className="flex gap-4 py-5 min-w-full overflow-x-auto custom-scrollbar-hidden transition ease-in-out"
          >
            <style>
                {
                    ` .custom-scrollbar-hidden::-webkit-scrollbar {
                    display:none;
                    }
                    custom-scrollbar-hidden
                    {
                    -ms-overflow-style:none;
                    scrollbar-width:none;
                    }`
                }
            </style>
            {metrics.map((metric, index) => {
              const isSelected = selectedMetric === index;
              return (
                <Card
                  key={index}
                  onClick={() =>
                    setSelectedMetric(selectedMetric === index ? null : index)
                  }
                  className={cn(
                    "min-w-[160px] ml-1 flex-shrink-0 cursor-pointer rounded-2xl transition",
                    isSelected
                      ? "border-black outline outline-black"
                      : "border-gray-200"
                  )}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between ">
                      <p className="text-sm text-gray-500 font-medium">
                        {metric.title}
                      </p>
                      {isSelected && (
                        <div className="w-5 h-5 text-black">
                          <CircleCheckBig className="w-[18px] h-[18px]  transition-all duration-200 text-black" />
                        </div>
                      )}
                    </div>
                    <div className="flex items-baseline">
                      <p className="text-2xl font-bold text-gray-900">
                        {metric.value}
                      </p>
                      {metric.suffix && (
                        <span className="text-md font-bold ml-1">
                          {metric.suffix}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
        {/* No Metrics */}
        <Card className="border border-gray-100 bg-gray-50">
          <CardContent className="p-8 text-center bg-gray-50 rounded-2xl">
            <div className="w-8 h-8 bg-white p-1 border border-gray-100 rounded mx-auto mb-4 text-black">
              <BarChart3 className="w-full h-full bg-white" />
            </div>
            <h3 className="font-waldenburg-ht text-lg font-bold text-gray-900 mb-2">
              No metrics
            </h3>
            <p className="text-sm text-gray-400 font-medium mb-6 max-w-sm mx-auto">
              Once you create an agent, you will be able to track metrics here.
            </p>
            <Button className="bg-black hover:bg-gray-800 text-white cursor-pointer rounded-xl">
              Create an agent
            </Button>
          </CardContent>
        </Card>

        {/* Overall Success Rate */}
        <div className="mt-8">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 rounded-full border-4 border-gray-200 mr-3 flex items-center justify-center">
              <div className="w-5.5 h-5.5 bg-white rounded-full"></div>
            </div>
            <h2 className="font-waldenburg-ht text-xl text-foreground font-bold">
              Overall success rate
            </h2>
          </div>
          <Card className="border border-gray-100">
            <CardContent className="py-16 text-center bg-gray-50 rounded-2xl">
              <div className="w-8 h-8 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-black">
                <BarChart3 className="w-full h-full" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                No metrics
              </h3>
              <p className="text-sm text-gray-500">
                There are no metrics for the specified period.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}