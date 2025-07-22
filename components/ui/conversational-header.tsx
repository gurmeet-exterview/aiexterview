// "use client";

// import React, { useState } from "react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Info,
//   Settings,
//   Check,
//   BarChart3,
//   X
// } from "lucide-react";

// export default function ConversationDashboard() {
//   const [acknowledged, setAcknowledged] = useState(false);
//   const [agentFilter, setAgentFilter] = useState("all-agents");
//   const [timeFilter, setTimeFilter] = useState("last-month");

//   const metrics = [
//     {
//       title: "Number of calls",
//       value: "0",
//       icon: Check,
//       highlighted: true,
//     },
//     {
//       title: "Average duration",
//       value: "0:00",
//     },
//     {
//       title: "Total cost",
//       value: "0",
//       suffix: "credits",
//     },
//     {
//       title: "Average cost",
//       value: "0",
//       suffix: "credits/call",
//     },
//     {
//       title: "Total LLM cost",
//       value: "$0.00",
//     },
//     {
//       title: "Average LLM cost",
//       value: "$0.00",
//       suffix: "/min",
//     },
//   ];


//   return (
//     <div className="w-full bg-gray-50/30">
//       {/* Alert Banner */}
//       {!acknowledged && (
//         <Alert className="border-0 rounded-none bg-gray-50 border-b border-gray-600">
//           <AlertDescription className="flex items-center justify-center w-full">
//             <div className="flex items-center">
//               <Info className="h-4 w-4 text-gray-700 mr-3 flex-shrink-0" />
//               <span className="text-sm text-gray-700 font-semibold">
//                 <span className="font-medium">[Action Needed]</span> Tools have migrated.{" "}
//                 <a href="#" className="text-gray-700 font-semibold underline hover:text-gray-700">
//                   Look what's changing when creating agents via API
//                 </a>
//               </span>
//             </div>
//             <Button
//               variant="outline"
//               size="sm"
//               className="ml-4 h-8 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 flex-shrink-0"
//               onClick={() => setAcknowledged(true)}
//             >
//               Acknowledge
//             </Button>
//           </AlertDescription>
//         </Alert>
//       )}

//       {/* Header */}
//       <div className="bg-white">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center border border-gray-400 py-1 px-2 rounded-3xl space-x-2 font-semibold">
//               <div className="w-2 h-2 bg-black rounded-full"></div>
//               <span className="text-sm text-gray-600">Active calls:</span>
//               <span className="text-sm font-bold">0</span>
//             </div>
//             <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
//               <Settings className="h-4 w-4 text-gray-500" />
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {/* Workspace Header */}
//         <div className="mb-8">
//           <p className="text-sm text-gray-500 mb-1">My Workspace</p>
//           <div className="flex items-center justify-between">
//             <h1 className="text-2xl font-semibold text-gray-900">
//               Good afternoon, Gurmeet
//             </h1>
//             <div className="flex items-center space-x-3">
//               <Select value={agentFilter} onValueChange={setAgentFilter}>
//                 <SelectTrigger className="w-32 h-9 border-gray-300">
//                   <SelectValue placeholder="All agents" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all-agents">All agents</SelectItem>
//                   <SelectItem value="active-agents">Active agents</SelectItem>
//                   <SelectItem value="inactive-agents">Inactive agents</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select value={timeFilter} onValueChange={setTimeFilter}>
//                 <SelectTrigger className="w-32 h-9 border-gray-300">
//                   <SelectValue placeholder="Last month" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="last-month">Last month</SelectItem>
//                   <SelectItem value="last-week">Last week</SelectItem>
//                   <SelectItem value="last-3-months">Last 3 months</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </div>

//         {/* Metrics Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
//           {metrics.map((metric, index) => (
//             <Card
//               key={index}
//               className={`${metric.highlighted
//                 ? "border-2 border-gray-300 shadow-sm"
//                 : "border border-gray-200"
//                 } hover:shadow-md transition-shadow duration-200`}
//             >
//               <CardContent className="p-4">
//                 <div className="flex items-center justify-between mb-2">
//                   <p className="text-xs text-gray-500 font-medium">
//                     {metric.title}
//                   </p>
//                   {metric.icon && (
//                     <metric.icon className="h-4 w-4 text-gray-400" />
//                   )}
//                 </div>
//                 <div className="flex items-baseline">
//                   <p className="text-2xl font-bold text-gray-900">
//                     {metric.value}
//                   </p>
//                   {metric.suffix && (
//                     <span className="text-xs text-gray-500 ml-1">
//                       {metric.suffix}
//                     </span>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>

//         {/* Main Metrics Area */}
//         <div className="flex flex-col space-y-6">
//           {/* No Metrics Card */}
//           <Card className="border border-gray-200">
//             <CardContent className="p-8 text-center bg-gray-100">
//               <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
//                 <BarChart3 className="w-full h-full" />
//               </div>
//               <h3 className="text-lg font-bold text-gray-900 mb-2">
//                 No metrics
//               </h3>
//               <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
//                 Once you create an agent, you will be able to track metrics here.
//               </p>
//               <Button className="bg-black hover:bg-gray-800 text-white">
//                 Create an agent
//               </Button>
//             </CardContent>
//           </Card>

//           {/* Overall Success Rate */}
//           <div>
//             <div className="flex items-center mb-4">
//               <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
//               <h2 className="text-lg font-bold text-gray-900">
//                 Overall success rate
//               </h2>
//             </div>
//             <Card className="border border-gray-200">
//               <CardContent className="p-8 text-center bg-gray-100">
//                 <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
//                   <BarChart3 className="w-full h-full" />
//                 </div>
//                 <h3 className="text-lg font-bold text-gray-900 mb-2">
//                   No metrics
//                 </h3>
//                 <p className="text-sm text-gray-500">
//                   There are no metrics for the specified period.
//                 </p>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import React, { useState } from "react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Info,
//   Settings,
//   Check,
//   BarChart3,
// } from "lucide-react";

// export default function ConversationDashboard() {
//   const [acknowledged, setAcknowledged] = useState(false);
//   const [agentFilter, setAgentFilter] = useState("all-agents");
//   const [timeFilter, setTimeFilter] = useState("last-month");
//   const [selectedMetric, setSelectedMetric] = useState<number | null>(null);

//   const metrics = [
//     {
//       title: "Number of calls",
//       value: "0",
//       suffix: "",
//     },
//     {
//       title: "Average duration",
//       value: "0:00",
//       suffix: "",
//     },
//     {
//       title: "Total cost",
//       value: "0",
//       suffix: "credits",
//     },
//     {
//       title: "Average cost",
//       value: "0",
//       suffix: "credits/call",
//     },
//     {
//       title: "Total LLM cost",
//       value: "$0.00",
//       suffix: "",
//     },
//     {
//       title: "Average LLM cost",
//       value: "$0.00",
//       suffix: "/min",
//     },
//   ];

//   return (
//     <div className="w-full bg-gray-50/30">
//       {/* Alert Banner */}
//       {!acknowledged && (
//         <Alert className="border-0 rounded-none bg-gray-50 border-b border-gray-600">
//           <AlertDescription className="flex items-center justify-center w-full">
//             <div className="flex items-center">
//               <Info className="h-4 w-4 text-gray-700 mr-3 flex-shrink-0" />
//               <span className="text-sm text-gray-700 font-semibold">
//                 <span className="font-medium">[Action Needed]</span> Tools have migrated.{" "}
//                 <a href="#" className="text-gray-700 font-semibold underline hover:text-gray-700">
//                   Look what's changing when creating agents via API
//                 </a>
//               </span>
//             </div>
//             <Button
//               variant="outline"
//               size="sm"
//               className="ml-4 h-8 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 flex-shrink-0"
//               onClick={() => setAcknowledged(true)}
//             >
//               Acknowledge
//             </Button>
//           </AlertDescription>
//         </Alert>
//       )}

//       {/* Header */}
//       <div className="bg-white">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center border border-gray-400 py-1 px-2 rounded-3xl space-x-2 font-semibold">
//               <div className="w-2 h-2 bg-black rounded-full"></div>
//               <span className="text-sm text-gray-600">Active calls:</span>
//               <span className="text-sm font-bold">0</span>
//             </div>
//             <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
//               <Settings className="h-4 w-4 text-gray-500" />
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {/* Workspace Header */}
//         <div className="mb-8">
//           <p className="text-sm text-gray-500 mb-1">My Workspace</p>
//           <div className="flex items-center justify-between">
//             <h1 className="text-2xl font-semibold text-gray-900">
//               Good afternoon, Gurmeet
//             </h1>
//             <div className="flex items-center space-x-3">
//               <Select value={agentFilter} onValueChange={setAgentFilter}>
//                 <SelectTrigger className="w-32 h-9 border-gray-300">
//                   <SelectValue placeholder="All agents" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all-agents">All agents</SelectItem>
//                   <SelectItem value="active-agents">Active agents</SelectItem>
//                   <SelectItem value="inactive-agents">Inactive agents</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select value={timeFilter} onValueChange={setTimeFilter}>
//                 <SelectTrigger className="w-32 h-9 border-gray-300">
//                   <SelectValue placeholder="Last month" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="last-month">Last month</SelectItem>
//                   <SelectItem value="last-week">Last week</SelectItem>
//                   <SelectItem value="last-3-months">Last 3 months</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </div>

//         {/* Metrics Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
//           {metrics.map((metric, index) => {
//             const isSelected = selectedMetric === index;
//             return (
//               <Card
//                 key={index}
//                 onClick={() => setSelectedMetric(index)}
//                 className={cn(
//                   "cursor-pointer transition-shadow duration-200",
//                   isSelected
//                     ? "border-2 border-black shadow-md"
//                     : "border border-gray-200 hover:shadow-sm"
//                 )}
//               >
//                 <CardContent className="p-4">
//                   <div className="flex items-center justify-between mb-2">
//                     <p className="text-xs text-gray-500 font-medium">
//                       {metric.title}
//                     </p>
//                     {isSelected && <Check className="h-4 w-4 text-black" />}
//                   </div>
//                   <div className="flex items-baseline">
//                     <p className="text-2xl font-bold text-gray-900">
//                       {metric.value}
//                     </p>
//                     {metric.suffix && (
//                       <span className="text-xs text-gray-500 ml-1">
//                         {metric.suffix}
//                       </span>
//                     )}
//                   </div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>

//         {/* No Metrics Card */}
//         <Card className="border border-gray-200">
//           <CardContent className="p-8 text-center bg-gray-100">
//             <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
//               <BarChart3 className="w-full h-full" />
//             </div>
//             <h3 className="text-lg font-bold text-gray-900 mb-2">
//               No metrics
//             </h3>
//             <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
//               Once you create an agent, you will be able to track metrics here.
//             </p>
//             <Button className="bg-black hover:bg-gray-800 text-white">
//               Create an agent
//             </Button>
//           </CardContent>
//         </Card>

//         {/* Overall Success Rate */}
//         <div className="mt-8">
//           <div className="flex items-center mb-4">
//             <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
//             <h2 className="text-lg font-bold text-gray-900">
//               Overall success rate
//             </h2>
//           </div>
//           <Card className="border border-gray-200">
//             <CardContent className="p-8 text-center bg-gray-100">
//               <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
//                 <BarChart3 className="w-full h-full" />
//               </div>
//               <h3 className="text-lg font-bold text-gray-900 mb-2">
//                 No metrics
//               </h3>
//               <p className="text-sm text-gray-500">
//                 There are no metrics for the specified period.
//               </p>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

// right code
// "use client";

// import React, { useState } from "react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Info,
//   Settings,
//   BarChart3,
// } from "lucide-react";

// export default function ConversationDashboard() {
//   const [acknowledged, setAcknowledged] = useState(false);
//   const [agentFilter, setAgentFilter] = useState("all-agents");
//   const [timeFilter, setTimeFilter] = useState("last-month");
//   const [selectedMetric, setSelectedMetric] = useState<number | null>(null);

//   const metrics = [
//     { title: "Number of calls", value: "0" },
//     { title: "Average duration", value: "0:00" },
//     { title: "Total cost", value: "0", suffix: "credits" },
//     { title: "Average cost", value: "0", suffix: "credits/call" },
//     { title: "Total LLM cost", value: "$0.00" },
//     { title: "Average LLM cost", value: "$0.00", suffix: "/min" },
//   ];

//   return (
//     <div className="w-full bg-gray-50/30">
//       {/* Alert */}
//       {!acknowledged && (
//         <Alert className="fixed border-0 rounded-none bg-gray-50 border-b border-gray-600">
//           <AlertDescription className="flex items-center justify-center w-full">
//             <div className="flex items-center">
//               <Info className="h-4 w-4 text-gray-700 mr-3 flex-shrink-0" />
//               <span className="text-sm text-gray-700 font-semibold">
//                 <span className="font-medium">[Action Needed]</span> Tools have migrated.{" "}
//                 <a href="#" className="text-gray-700 font-semibold underline hover:text-gray-700">
//                   Look what's changing when creating agents via API
//                 </a>
//               </span>
//             </div>
//             <Button
//               variant="outline"
//               size="sm"
//               className="ml-4 h-8 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 flex-shrink-0"
//               onClick={() => setAcknowledged(true)}
//             >
//               Acknowledge
//             </Button>
//           </AlertDescription>
//         </Alert>
//       )}

//       {/* Header */}
//       <div className="bg-white mt-10">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center border border-gray-400 py-1 px-2 rounded-3xl space-x-2 font-semibold">
//               <div className="w-2 h-2 bg-black rounded-full"></div>
//               <span className="text-sm text-gray-600">Active calls:</span>
//               <span className="text-sm font-bold">0</span>
//             </div>
//             <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
//               <Settings className="h-4 w-4 text-gray-500" />
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {/* Workspace Header */}
//         <div className="mb-8">
//           <p className="text-sm text-gray-500 mb-1">My Workspace</p>
//           <div className="flex items-center justify-between">
//             <h1 className="text-2xl font-semibold text-gray-900">
//               Good afternoon, Gurmeet
//             </h1>
//             <div className="flex items-center space-x-3">
//               <Select value={agentFilter} onValueChange={setAgentFilter}>
//                 <SelectTrigger className="w-32 h-9 border-gray-300">
//                   <SelectValue placeholder="All agents" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all-agents">All agents</SelectItem>
//                   <SelectItem value="active-agents">Active agents</SelectItem>
//                   <SelectItem value="inactive-agents">Inactive agents</SelectItem>
//                 </SelectContent>
//               </Select>
//               <Select value={timeFilter} onValueChange={setTimeFilter}>
//                 <SelectTrigger className="w-32 h-9 border-gray-300">
//                   <SelectValue placeholder="Last month" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="last-month">Last month</SelectItem>
//                   <SelectItem value="last-week">Last week</SelectItem>
//                   <SelectItem value="last-3-months">Last 3 months</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </div>

//         {/* Metrics Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
//           {metrics.map((metric, index) => {
//             const isSelected = selectedMetric === index;
//             return (
//               <Card
//                 key={index}
//                 onClick={() =>
//                   setSelectedMetric(selectedMetric === index ? null : index)
//                 }
//                 className={cn(
//                   "cursor-pointer transition-shadow duration-200",
//                   isSelected
//                     ? "border-2 border-black outline-2  outline-black "
//                     : "border border-gray-200 "
//                 )}
//               >
//                 <CardContent className="p-4">
//                   <div className="flex items-center justify-between mb-2">
//                     <p className="text-xs text-gray-500 font-medium">
//                       {metric.title}
//                     </p>
//                     {isSelected && (
//                       <div className="w-5 h-5">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="w-full h-full text-black"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2.2"
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                         >
//                           <circle cx="12" cy="12" r="10" />
//                           <path d="M9 12l2 2 4-4" />
//                         </svg>
//                       </div>
//                     )}
//                   </div>
//                   <div className="flex items-baseline">
//                     <p className="text-2xl font-bold text-gray-900">
//                       {metric.value}
//                     </p>
//                     {metric.suffix && (
//                       <span className="text-xs text-gray-500 ml-1">
//                         {metric.suffix}
//                       </span>
//                     )}
//                   </div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>

//         {/* No Metrics */}
//         <Card className="border border-gray-200">
//           <CardContent className="p-8 text-center bg-gray-100">
//             <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
//               <BarChart3 className="w-full h-full" />
//             </div>
//             <h3 className="text-lg font-bold text-gray-900 mb-2">
//               No metrics
//             </h3>
//             <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
//               Once you create an agent, you will be able to track metrics here.
//             </p>
//             <Button className="bg-black hover:bg-gray-800 text-white">
//               Create an agent
//             </Button>
//           </CardContent>
//         </Card>

//         {/* Overall Success Rate */}
//         <div className="mt-8">
//           <div className="flex items-center mb-4">
//             <div className="w-8 h-8 rounded-full border-4 border-gray-200 mr-3 flex items-center justify-center">
//               <div className="w-5.5 h-5.5 bg-white rounded-full"></div>
//             </div>
//             <h2 className="text-lg font-bold text-gray-900">Overall success rate</h2>
//           </div>
//           <Card className="border border-gray-200">
//             <CardContent className="p-8 text-center bg-gray-100">
//               <div className="w-6 h-6 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-gray-400">
//                 <BarChart3 className="w-full h-full" />
//               </div>
//               <h3 className="text-lg font-bold text-gray-900 mb-2">
//                 No metrics
//               </h3>
//               <p className="text-sm text-gray-500">
//                 There are no metrics for the specified period.
//               </p>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

// test code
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
  Trash2,
  MoreHorizontal,
} from "lucide-react";

export default function ConversationDashboard() {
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

  return (
    <div className="w-full bg-gray-50/30">
      {/* Alert */}
      {!acknowledged && (
        <Alert className="fixed border-0 rounded-none bg-gray-50 border-b border-gray-600">
          <AlertDescription className="flex items-center justify-center w-full">
            <div className="flex items-center">
              <Info className="h-4 w-4 text-gray-700 mr-3 flex-shrink-0" />
              <span className="text-sm text-gray-700 font-semibold">
                <span className="font-medium">[Action Needed]</span> Tools have migrated.{" "}
                <a href="#" className="text-gray-700 font-semibold underline hover:text-gray-700">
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
      <div className="bg-white mt-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center border border-gray-400 py-1 px-2 rounded-3xl space-x-2 font-semibold">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm text-gray-600">Active calls:</span>
              <span className="text-sm font-bold">0</span>
            </div>
            
            {/* Settings Dialog */}
            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <Settings className="h-4 w-4 text-gray-500" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] p-6 bg-white border border-gray-200 shadow-xl ">
                <DialogHeader className="pb-4">
                  <DialogTitle className="flex items-center gap-3 text-lg font-semibold text-gray-900">
                    <Settings className="h-5 w-5 text-gray-700" />
                    Dashboard settings
                  </DialogTitle>
                  <p className="text-sm text-gray-500 font-normal mt-2">
                    Configure custom dashboard charts to better suit your needs.
                  </p>
                </DialogHeader>
                
                <div className="space-y-4">
                  {/* Chart Item */}
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <BarChart3 className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Overall success rate</p>
                        <p className="text-sm text-gray-500">Conversation success chart</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-gray-400 hover:text-gray-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-gray-400 hover:text-gray-600"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Add Chart Button */}
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 h-10 border-dashed border-gray-300
                     text-gray-600 hover:text-gray-900 hover:border-gray-400 " >
                      <div className="flex items-center border-2 border-gray-800 hover:inset-shadow-sm hover:shadow-gray-400  py-1 px-2 rounded-xl space-x-2 font-semibold">
                         <Plus className="h-2.5 w-2.5" />
                    Add chart
                      </div>
                   
                  </Button>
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
          {metrics.map((metric, index) => {
            const isSelected = selectedMetric === index;
            return (
              <Card
                key={index}
                onClick={() =>
                  setSelectedMetric(selectedMetric === index ? null : index)
                }
                className={cn(
                  "cursor-pointer transition-shadow duration-200",
                  isSelected
                    ? "border-2 border-black outline-2  outline-black "
                    : "border border-gray-200 "
                )}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-gray-500 font-medium">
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
            );
          })}
        </div>

        {/* No Metrics */}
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
        <div className="mt-8">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 rounded-full border-4 border-gray-200 mr-3 flex items-center justify-center">
              <div className="w-5.5 h-5.5 bg-white rounded-full"></div>
            </div>
            <h2 className="text-lg font-bold text-gray-900">Overall success rate</h2>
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
  );
}