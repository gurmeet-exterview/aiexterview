// components/ConversationDashboard.tsx
"use client";

import React, { useState } from "react";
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
  Trash ,
  GripVertical ,
} from "lucide-react";

// ✅ Make isCollapsedSidebar optional with a default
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

  const metrics = [
    { title: "Number of calls", value: "0" },
    { title: "Average duration", value: "0:00" },
    { title: "Total cost", value: "0", suffix: "credits" },
    { title: "Average cost", value: "0", suffix: "credits/call" },
    { title: "Total LLM cost", value: "$0.00" },
    { title: "Average LLM cost", value: "$0.00", suffix: "/min" },
  ];

  // 🔧 Fixed header margin to use inline style for dynamic alert height
  const headerMarginTop = acknowledged ? "mt-10" : "";

  return (
    <div className="w-full bg-gray-50/30">
      {/* Alert */}
      {!acknowledged && (
        <Alert
          className="fixed top-0 right-0 z-50 border-0 rounded-none bg-gray-50 border-b border-gray-600"
          style={{ left: sidebarWidth, height: alertHeight }}
        >
          <AlertDescription className="flex items-center justify-center w-full">
            <div className="flex items-center">
              <Info className="h-4 w-4 text-gray-700 mr-3 flex-shrink-0" />
              <span className="text-sm text-gray-700 font-semibold">
                <span className="font-medium">[Action Needed]</span> Tools have migrated.{" "}
                <a
                  href="#"
                  className="text-gray-700 font-semibold underline hover:text-gray-700"
                >
                  Look what's changing when creating agents via API
                </a>
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="ml-4 h-8 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 flex-shrink-0"
              onClick={() => setAcknowledged(true)}
            >
              Acknowledge
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Header */}
      <div className={cn("bg-white", headerMarginTop)} style={!acknowledged ? { marginTop: alertHeight } : undefined}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mt-18">
            <div className="flex items-center border border-gray-400 py-2 px-3 rounded-3xl space-x-2 font-semibold ">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm text-gray-800">Active calls:</span>
              <span className="text-sm font-bold">0</span>
            </div>

            {/* Settings Dialog */}
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="h-10 w-10 p-0 mr-5 hover:bg-gray-100 rounded-xl cursor-pointer">
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" 
                 fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-settings w-[18px] h-[18px]">
                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] p-6 bg-white border border-gray-200 shadow-xl  font-waldenburg-ht">
                <DialogHeader className="pb-4">
                  <DialogTitle className="flex items-center gap-3 text-lg font-semibold text-gray-900 rounded-2xl ">
                    <Settings className="h-9 w-9 text-gray-700 border border-gray-50 px-2 rounded-lg" />
                    Dashboard settings
                  </DialogTitle>
                  <p className="text-sm text-gray-500 font-semibold mt-2 ">
                    Configure custom dashboard charts to better suit your needs.
                  </p>
                </DialogHeader>

                <div className="space-y-4">
                  {/* Chart Item */}
                  <div className="flex items-center justify-between py-1 px-2 rounded-xl hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-white p-1 rounded mx-auto mb-4 py- text-black">
              <BarChart3 className="w-full h-full bg-white" />
            </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          Overall success rate
                        </p>
                        <p className="text-sm text-gray-500">
                          Conversation success chart
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0 text-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer"
                      >
                        <Trash  className="h-3 w-3 text-gray-700 " />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0 ttext-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer"
                      >
                        <GripVertical className="h-7 w-7  text-gray-700" />
                      </Button>
                    </div>
                  </div>

                  {/* Add Chart Button */}
                  <button
                   
                    className="w-full justify-start gap-2 h-10 
                      text-gray-800 hover:text-gray-900   cursor-pointer">
                    <div className="flex items-center  py-1 px-2 rounded-xl border border-gray-300
                    space-x-2 font-semibold hover:bg-gray-50 font-waldenburg-ht w-26 h-10 ">
                      <Plus className="h-2.5 w-2.5 mr-1" />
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
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Workspace Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 font-medium mb-1">My Workspace</p>
          <div className="flex items-center justify-between">
            <h5 className="font-waldenburg-ht line-clamp-1 text-2xl md:text-3xl font-bold text-gray-alpha-950 min-h-[30px]">
              Good Morning, Gurmeet
            </h5>
            <div className="flex items-center space-x-3 text-black">
              <Select value={agentFilter} onValueChange={setAgentFilter}>
                <SelectTrigger className="w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
                  <SelectValue placeholder="All agents" />
                </SelectTrigger>
                <SelectContent className="">
                  <SelectItem value="all-agents">All agents</SelectItem>
                  <SelectItem value="active-agents">Active agents</SelectItem>
                  <SelectItem value="inactive-agents">Inactive agents</SelectItem>
                </SelectContent>
              </Select>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="w-32 h-9 border-gray-300 hover:bg-gray-50 cursor-pointer">
                  <SelectValue placeholder="Last month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-month">Last month</SelectItem>
                  <SelectItem value="last-week">Last week</SelectItem>
                  <SelectItem value="last-3-months">Last 3 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {metrics.map((metric, index) => {
            const isSelected = selectedMetric === index;
            return (
              <Card
                key={index}
                onClick={() =>
                  setSelectedMetric(selectedMetric === index ? null : index)
                }
                className={cn(
                  "cursor-pointer rounded-2xl",
                  isSelected
                    ? " border-black outline outline-black"
                    : " border-gray-200"
                )}
              >
                <CardContent className="p-3.5 ">
                  <div className="flex items-center justify-between mb-2 ">
                    <p className="text-md text-gray-500 font-medium">
                      {metric.title}
                    </p>
                    {isSelected && (
                      <div className="w-5 h-5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-full h-full text-black"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M9 12l2 2 4-4" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex items-baseline">
                    <p className="text-3xl font-bold text-gray-900">
                      {metric.value}
                    </p>
                    {metric.suffix && (
                      <span className="text-md text-black font-bold ml-1">
                        {metric.suffix}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* No Metrics */}
        <Card className="border border-gray-100  bg-gray-50">
          <CardContent className="p-8 text-center bg-gray-50 rounded-2xl">
            <div className="w-8 h-8 bg-white p-1 border border-gray-100  rounded mx-auto mb-4 text-black">
              <BarChart3 className="w-full h-full bg-white" />
            </div>
            <h3 className="font-waldenburg-ht text-lg font-bold text-gray-900 mb-2">No metrics</h3>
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
            <h2 className="font-waldenburg-ht text-xl text-foreground font-bold">Overall success rate</h2>
          </div>
          <Card className="border border-gray-100">
            <CardContent className="py-16 text-center bg-gray-50 rounded-2xl">
              <div className="w-8 h-8 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-black">
                <BarChart3 className="w-full h-full" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">No metrics</h3>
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
