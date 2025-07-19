"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
  Check,
  BarChart3,
  X
} from "lucide-react";

export default function ConversationDashboard() {
  const [acknowledged, setAcknowledged] = useState(false);
  const [agentFilter, setAgentFilter] = useState("all-agents");
  const [timeFilter, setTimeFilter] = useState("last-month");

  const metrics = [
    {
      title: "Number of calls",
      value: "0",
      icon: Check,
      highlighted: true,
    },
    {
      title: "Average duration",
      value: "0:00",
    },
    {
      title: "Total cost",
      value: "0",
      suffix: "credits",
    },
    {
      title: "Average cost",
      value: "0",
      suffix: "credits/call",
    },
    {
      title: "Total LLM cost",
      value: "$0.00",
    },
    {
      title: "Average LLM cost",
      value: "$0.00",
      suffix: "/min",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50/30">
      {/* Alert Banner */}
      {!acknowledged && (
        <Alert className="border-0 rounded-none bg-blue-50 border-b border-blue-100">
          <AlertDescription className="flex items-center justify-between w-full">
            <div className="flex items-center">
              <Info className="h-4 w-4 text-blue-600 mr-3 flex-shrink-0" />
              <span className="text-sm text-gray-700">
                <span className="font-medium">[Action Needed]</span> Tools have migrated.{" "}
                <a href="#" className="text-blue-600 underline hover:text-blue-700">
                  Look what's changing when creating agents via API
                </a>
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="ml-4 h-8 border-gray-300 text-gray-700 hover:bg-gray-50 flex-shrink-0"
              onClick={() => setAcknowledged(true)}
            >
              Acknowledge
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center border border-gray-400 py-1 px-2 rounded-3xl space-x-2 font-semibold">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm text-gray-600">Active calls:</span>
              <span className="text-sm font-bold">0</span>
            </div>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Settings className="h-4 w-4 text-gray-500" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Workspace Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-1">My Workspace</p>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">
              Good afternoon, Gurmeet
            </h1>
            <div className="flex items-center space-x-3">
              <Select value={agentFilter} onValueChange={setAgentFilter}>
                <SelectTrigger className="w-32 h-9 border-gray-300">
                  <SelectValue placeholder="All agents" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-agents">All agents</SelectItem>
                  <SelectItem value="active-agents">Active agents</SelectItem>
                  <SelectItem value="inactive-agents">Inactive agents</SelectItem>
                </SelectContent>
              </Select>
              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="w-32 h-9 border-gray-300">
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
          {metrics.map((metric, index) => (
            <Card
              key={index}
              className={`${metric.highlighted
                ? "border-2 border-gray-300 shadow-sm"
                : "border border-gray-200"
                } hover:shadow-md transition-shadow duration-200`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-gray-500 font-medium">
                    {metric.title}
                  </p>
                  {metric.icon && (
                    <metric.icon className="h-4 w-4 text-gray-400" />
                  )}
                </div>
                <div className="flex items-baseline">
                  <p className="text-2xl font-bold text-gray-900">
                    {metric.value}
                  </p>
                  {metric.suffix && (
                    <span className="text-xs text-gray-500 ml-1">
                      {metric.suffix}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Metrics Area */}
        <div className="flex flex-col space-y-6">
          {/* No Metrics Card */}
          <Card className="border border-gray-200">
            <CardContent className="p-8 text-center bg-gray-100">
              <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
                <BarChart3 className="w-full h-full" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                No metrics
              </h3>
              <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
                Once you create an agent, you will be able to track metrics here.
              </p>
              <Button className="bg-black hover:bg-gray-800 text-white">
                Create an agent
              </Button>
            </CardContent>
          </Card>

          {/* Overall Success Rate */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
              <h2 className="text-lg font-bold text-gray-900">
                Overall success rate
              </h2>
            </div>
            <Card className="border border-gray-200">
              <CardContent className="p-8 text-center bg-gray-100">
                <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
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
    </div>
  );
}