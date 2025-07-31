// // components/ConversationDashboard.tsx
// "use client";

// import React, { useRef, useState } from "react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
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
//   Plus,
//   Trash,
//   GripVertical,
//   SettingsIcon,
//   ChevronRight,
//   ChevronLeft,
// } from "lucide-react";
// import { ScrollArea } from "./scroll-area";
// // import { HorizontalScrollbar } from "./horizontalScrollbar"; // Removed this import

// interface ConversationDashboardProps {
//   isCollapsedSidebar?: boolean;
//   sidebarWidth: string;
//   alertHeight: string;
// }

// export default function ConversationDashboard({
//   isCollapsedSidebar = false, // Default value
//   sidebarWidth,
//   alertHeight,
// }: ConversationDashboardProps) {
//   const [acknowledged, setAcknowledged] = useState(false);
//   const [agentFilter, setAgentFilter] = useState("all-agents");
//   const [timeFilter, setTimeFilter] = useState("last-month");
//   const [selectedMetric, setSelectedMetric] = useState<number | null>(null);
//   const [settingsOpen, setSettingsOpen] = useState(false);

//   const metrics = [
//     { title: "Number of calls", value: "0" },
//     { title: "Average duration", value: "0:00" },
//     { title: "Total cost", value: "0", suffix: "credits" },
//     { title: "Average cost", value: "0", suffix: "credits/call" },
//     { title: "Total LLM cost", value: "$0.00" },
//     { title: "Average LLM cost", value: "$0.00", suffix: "/min" },
//   ];

//   const scrollRef = useRef<HTMLDivElement>(null);

//   const scroll = (direction: "left" | "right") => {
//     if (scrollRef.current) {
//       const scrollAmount = 220; // Width of one card
//       scrollRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="w-full bg-gray-50/30">
//       {/* Header */}
//       <div>
//         <div className="max-w-7xl mx-auto px-2 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center border border-gray-400 py-2 px-3 rounded-3xl space-x-2 font-semibold ">
//               <div className="w-2 h-2 bg-black rounded-full"></div>
//               <span className="text-sm text-gray-800">Active calls:</span>
//               <span className="text-sm font-bold">0</span>
//             </div>

//             {/* Settings Dialog */}
//             <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="h-10 w-10 p-0 mr-5 hover:bg-gray-100 rounded-xl cursor-pointer"
//                 >
//                   <SettingsIcon />
//                 </Button>
//               </DialogTrigger>

//               <DialogContent className="max-w-[95%] sm:max-w-[500px] p-4 sm:p-6 bg-white border border-gray-200 shadow-xl font-waldenburg-ht overflow-y-auto max-h-[90vh] rounded-xl">
//                 <DialogHeader className="pb-4">
//                   <DialogTitle className="flex items-center gap-3 text-lg font-semibold text-gray-900 rounded-2xl">
//                     <Settings className="h-9 w-9 text-gray-700 border border-gray-50 px-2 rounded-lg" />
//                     Dashboard settings
//                   </DialogTitle>
//                   <p className="text-sm text-gray-500 font-semibold mt-2">
//                     Configure custom dashboard charts to better suit your needs.
//                   </p>
//                 </DialogHeader>

//                 <div className="space-y-4">
//                   {/* Chart Item */}
//                   <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-2 rounded-xl hover:bg-gray-50 cursor-pointer space-y-2 sm:space-y-0">
//                     <div className="flex items-center gap-3">
//                       <div className="w-7 h-7 bg-white p-1 rounded text-black">
//                         <BarChart3 className="w-full h-full bg-white" />
//                       </div>
//                       <div>
//                         <p className="font-medium text-gray-900">
//                           Overall success rate
//                         </p>
//                         <p className="text-sm text-gray-500">
//                           Conversation success chart
//                         </p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-2 self-end sm:self-auto">
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         className="h-10 w-10 p-0 text-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer"
//                       >
//                         <Trash className="h-3 w-3 text-gray-700" />
//                       </Button>
//                       <Button
//                         variant="ghost"
//                         size="sm"
//                         className="h-10 w-10 p-0 text-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer"
//                       >
//                         <GripVertical className="h-7 w-7 text-gray-700" />
//                       </Button>
//                     </div>
//                   </div>

//                   {/* Add Chart Button */}
//                   <button className="w-full">
//                     <div
//                       className="flex items-center py-1 px-2 rounded-xl border border-gray-300
//           space-x-2 font-semibold hover:bg-gray-50 text-gray-800 hover:text-gray-900 font-waldenburg-ht w-full h-10 justify-center sm:justify-start"
//                     >
//                       <Plus className="h-3 w-3 mr-1" />
//                       Add chart
//                     </div>
//                   </button>
//                 </div>
//               </DialogContent>
//             </Dialog>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         {/* Workspace Header */}
//         <div className="mb-8">
//           <p className="text-sm text-gray-500 font-medium mb-1">
//             My Workspace
//           </p>
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//             <h5 className="font-waldenburg-ht line-clamp-1 text-2xl md:text-3xl font-bold text-gray-alpha-950 min-h-[30px]">
//               Good Morning, Gurmeet
//             </h5>

//             <div className="flex flex-row ml-30 sm:flex-row  sm:space-x-2  sm:ml-auto gap-2 items-end">
//               <Select value={agentFilter} onValueChange={setAgentFilter}>
//                 <SelectTrigger className="w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
//                   <SelectValue placeholder="All agents" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
//                   <SelectItem value="all-agents">All agents</SelectItem>
//                   <SelectItem value="active-agents">Active agents</SelectItem>
//                   <SelectItem value="inactive-agents">
//                     Inactive agents
//                   </SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select value={timeFilter} onValueChange={setTimeFilter}>
//                 <SelectTrigger className="w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
//                   <SelectValue placeholder="Last month" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
//                   <SelectItem value="last-month">Last month</SelectItem>
//                   <SelectItem value="last-week">Last week</SelectItem>
//                   <SelectItem value="last-3-months">Last 3 months</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </div>
//         <div className="relative p-6">
//           <h2 className="text-2xl font-bold mb-4">Dashboard Metrics</h2>
//           {/* Arrows */}
//           <button
//             onClick={() => scroll("left")}
//             className="absolute cursor-pointer z-10 left-0 top-1/2 -translate-y-1/2 bg-white shadow p-1 rounded-full"
//           >
//             <ChevronLeft />
//           </button>
//           <button
//             onClick={() => scroll("right")}
//             className="absolute cursor-pointer z-10 right-0 top-1/2 -translate-y-1/2 bg-white shadow p-1 rounded-full"
//           >
//             <ChevronRight />
//           </button>

//           {/* Scrollable content with ScrollArea */}
//           {/* Removed HorizontalScrollbar component and applied overflow-x-auto directly */}
//           <div
//             ref={scrollRef}
//             className="flex gap-4 py-2 px-4 min-w-full overflow-x-hidden "
//           >
//             {metrics.map((metric, index) => {
//               const isSelected = selectedMetric === index;
//               return (
//                 <Card
//                   key={index}
//                   onClick={() =>
//                     setSelectedMetric(selectedMetric === index ? null : index)
//                   }
//                   className={cn(
//                     "min-w-[220px] flex-shrink-0 cursor-pointer rounded-2xl transition",
//                     isSelected
//                       ? "border-black outline outline-black"
//                       : "border-gray-200"
//                   )}
//                 >
//                   <CardContent className="p-4">
//                     <div className="flex items-center justify-between mb-2">
//                       <p className="text-sm text-gray-500 font-medium">
//                         {metric.title}
//                       </p>
//                       {isSelected && (
//                         <div className="w-5 h-5 text-black">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="w-full h-full"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2.2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             viewBox="0 0 24 24"
//                           >
//                             <circle cx="12" cy="12" r="10" />
//                             <path d="M9 12l2 2 4-4" />
//                           </svg>
//                         </div>
//                       )}
//                     </div>
//                     <div className="flex items-baseline">
//                       <p className="text-2xl font-bold text-gray-900">
//                         {metric.value}
//                       </p>
//                       {metric.suffix && (
//                         <span className="text-md font-bold ml-1">
//                           {metric.suffix}
//                         </span>
//                       )}
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </div>
//         </div>
//         {/* No Metrics */}
//         <Card className="border border-gray-100 bg-gray-50">
//           <CardContent className="p-8 text-center bg-gray-50 rounded-2xl">
//             <div className="w-8 h-8 bg-white p-1 border border-gray-100 rounded mx-auto mb-4 text-black">
//               <BarChart3 className="w-full h-full bg-white" />
//             </div>
//             <h3 className="font-waldenburg-ht text-lg font-bold text-gray-900 mb-2">
//               No metrics
//             </h3>
//             <p className="text-sm text-gray-400 font-medium mb-6 max-w-sm mx-auto">
//               Once you create an agent, you will be able to track metrics here.
//             </p>
//             <Button className="bg-black hover:bg-gray-800 text-white cursor-pointer rounded-xl">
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
//             <h2 className="font-waldenburg-ht text-xl text-foreground font-bold">
//               Overall success rate
//             </h2>
//           </div>
//           <Card className="border border-gray-100">
//             <CardContent className="py-16 text-center bg-gray-50 rounded-2xl">
//               <div className="w-8 h-8 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-black">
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

// new code for test 
// "use client";

// import React, { useRef, useState } from "react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Settings,
//   BarChart3,
//   Plus,
//   Trash,
//   GripVertical,
//   SettingsIcon,
//   ChevronRight,
//   ChevronLeft,
// } from "lucide-react";

// interface ConversationDashboardProps {
//   isCollapsedSidebar?: boolean;
//   sidebarWidth: string;
//   alertHeight: string;
// }

// export default function ConversationDashboard({
//   isCollapsedSidebar = false,
//   sidebarWidth,
//   alertHeight,
// }: ConversationDashboardProps) {
//   const [agentFilter, setAgentFilter] = useState("all-agents");
//   const [timeFilter, setTimeFilter] = useState("last-month");
//   const [selectedMetric, setSelectedMetric] = useState<number | null>(null);
//   const [settingsOpen, setSettingsOpen] = useState(false);

//   const metrics = [
//     { title: "Number of calls", value: "0" },
//     { title: "Average duration", value: "0:00" },
//     { title: "Total cost", value: "0", suffix: "credits" },
//     { title: "Average cost", value: "0", suffix: "credits/call" },
//     { title: "Total LLM cost", value: "$0.00" },
//     { title: "Average LLM cost", value: "$0.00", suffix: "/min" },
//   ];

//   const scrollRef = useRef<HTMLDivElement>(null);

//   const scroll = (direction: "left" | "right") => {
//     if (scrollRef.current) {
//       const scrollAmount = 220;
//       scrollRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="w-full bg-gray-50/30">
//       {/* Header */}
//       <div>
//         <div className="max-w-7xl mx-auto px-2 py-4">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center border border-gray-400 py-2 px-3 rounded-3xl space-x-2 font-semibold">
//               <div className="w-2 h-2 bg-black rounded-full"></div>
//               <span className="text-sm text-gray-800">Active calls:</span>
//               <span className="text-sm font-bold">0</span>
//             </div>

//             <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="h-8 w-8 p-0 mr-5 hover:bg-gray-100 rounded-xl cursor-pointer sm:h-10 sm:w-10"
//                 >
//                   <SettingsIcon />
//                 </Button>
//               </DialogTrigger>

//               <DialogContent className="max-w-[95%] sm:max-w-[500px] p-4 sm:p-6 bg-white border border-gray-200 shadow-xl font-waldenburg-ht overflow-y-auto max-h-[90vh] rounded-xl">
//                 <DialogHeader className="pb-4">
//                   <DialogTitle className="flex items-center gap-3 text-lg font-semibold text-gray-900 rounded-2xl">
//                     <Settings className="h-9 w-9 text-gray-700 border border-gray-50 px-2 rounded-lg" />
//                     Dashboard settings
//                   </DialogTitle>
//                   <p className="text-sm text-gray-500 font-semibold mt-2">
//                     Configure custom dashboard charts to better suit your needs.
//                   </p>
//                 </DialogHeader>

//                 <div className="space-y-4">
//                   <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-2 rounded-xl hover:bg-gray-50 cursor-pointer space-y-2 sm:space-y-0">
//                     <div className="flex items-center gap-3">
//                       <div className="w-7 h-7 bg-white p-1 rounded text-black">
//                         <BarChart3 className="w-full h-full bg-white" />
//                       </div>
//                       <div>
//                         <p className="font-medium text-gray-900">Overall success rate</p>
//                         <p className="text-sm text-gray-500">Conversation success chart</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-2 self-end sm:self-auto">
//                       <Button variant="ghost" size="sm" className="h-10 w-10 p-0 text-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer">
//                         <Trash className="h-3 w-3 text-gray-700" />
//                       </Button>
//                       <Button variant="ghost" size="sm" className="h-10 w-10 p-0 text-gray-400 hover:bg-gray-100 rounded-xl cursor-pointer">
//                         <GripVertical className="h-7 w-7 text-gray-700" />
//                       </Button>
//                     </div>
//                   </div>

//                   <button className="w-full">
//                     <div className="flex items-center py-1 px-2 rounded-xl border border-gray-300 space-x-2 font-semibold hover:bg-gray-50 text-gray-800 hover:text-gray-900 font-waldenburg-ht w-full h-10 justify-center sm:justify-start">
//                       <Plus className="h-3 w-3 mr-1" />
//                       Add chart
//                     </div>
//                   </button>
//                 </div>
//               </DialogContent>
//             </Dialog>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         <div className="mb-8">
//           <p className="text-sm text-gray-500 font-medium mb-1">My Workspace</p>
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//             <h5 className="font-waldenburg-ht line-clamp-1 text-xl sm:text-2xl md:text-3xl font-bold text-gray-alpha-950 min-h-[30px]">
//               Good Morning, Gurmeet
//             </h5>

//             <div className="flex flex-col sm:flex-row sm:space-x-2 w-full sm:w-auto">
//               <Select value={agentFilter} onValueChange={setAgentFilter}>
//                 <SelectTrigger className="w-full sm:w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
//                   <SelectValue placeholder="All agents" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
//                   <SelectItem value="all-agents">All agents</SelectItem>
//                   <SelectItem value="active-agents">Active agents</SelectItem>
//                   <SelectItem value="inactive-agents">Inactive agents</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select value={timeFilter} onValueChange={setTimeFilter}>
//                 <SelectTrigger className="w-full sm:w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
//                   <SelectValue placeholder="Last month" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
//                   <SelectItem value="last-month">Last month</SelectItem>
//                   <SelectItem value="last-week">Last week</SelectItem>
//                   <SelectItem value="last-3-months">Last 3 months</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </div>

//         <div className="relative p-6">
//           <h2 className="text-2xl font-bold mb-4">Dashboard Metrics</h2>

//           <button
//             onClick={() => scroll("left")}
//             className="absolute cursor-pointer z-10 left-0 top-1/2 -translate-y-1/2 bg-white shadow p-1 rounded-full"
//           >
//             <ChevronLeft />
//           </button>
//           <button
//             onClick={() => scroll("right")}
//             className="absolute cursor-pointer z-10 right-0 top-1/2 -translate-y-1/2 bg-white shadow p-1 rounded-full"
//           >
//             <ChevronRight />
//           </button>

//           {/* ✅ Fixed scroll wrapper */}
//           <div
//             ref={scrollRef}
//             className="flex gap-4 py-2 px-4 w-full max-w-full overflow-x-auto scroll-smooth"
//           >
//             {metrics.map((metric, index) => {
//               const isSelected = selectedMetric === index;
//               return (
//                 <Card
//                   key={index}
//                   onClick={() =>
//                     setSelectedMetric(selectedMetric === index ? null : index)
//                   }
//                   className={cn(
//                     "min-w-[220px] flex-shrink-0 cursor-pointer rounded-2xl transition",
//                     isSelected
//                       ? "border-black outline outline-black"
//                       : "border-gray-200"
//                   )}
//                 >
//                   <CardContent className="p-4">
//                     <div className="flex items-center justify-between mb-2">
//                       <p className="text-sm text-gray-500 font-medium">
//                         {metric.title}
//                       </p>
//                       {isSelected && (
//                         <div className="w-5 h-5 text-black">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="w-full h-full"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2.2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             viewBox="0 0 24 24"
//                           >
//                             <circle cx="12" cy="12" r="10" />
//                             <path d="M9 12l2 2 4-4" />
//                           </svg>
//                         </div>
//                       )}
//                     </div>
//                     <div className="flex items-baseline">
//                       <p className="text-2xl font-bold text-gray-900">
//                         {metric.value}
//                       </p>
//                       {metric.suffix && (
//                         <span className="text-md font-bold ml-1">
//                           {metric.suffix}
//                         </span>
//                       )}
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </div>
//         </div>

//         <Card className="border border-gray-100 bg-gray-50">
//           <CardContent className="p-8 text-center bg-gray-50 rounded-2xl">
//             <div className="w-8 h-8 bg-white p-1 border border-gray-100 rounded mx-auto mb-4 text-black">
//               <BarChart3 className="w-full h-full bg-white" />
//             </div>
//             <h3 className="font-waldenburg-ht text-lg font-bold text-gray-900 mb-2">
//               No metrics
//             </h3>
//             <p className="text-sm text-gray-400 font-medium mb-6 max-w-sm mx-auto">
//               Once you create an agent, you will be able to track metrics here.
//             </p>
//             <Button className="bg-black hover:bg-gray-800 text-white cursor-pointer rounded-xl">
//               Create an agent
//             </Button>
//           </CardContent>
//         </Card>

//         <div className="mt-8">
//           <div className="flex items-center mb-4">
//             <div className="w-8 h-8 rounded-full border-4 border-gray-200 mr-3 flex items-center justify-center">
//               <div className="w-5.5 h-5.5 bg-white rounded-full"></div>
//             </div>
//             <h2 className="font-waldenburg-ht text-xl text-foreground font-bold">
//               Overall success rate
//             </h2>
//           </div>
//           <Card className="border border-gray-100">
//             <CardContent className="py-16 text-center bg-gray-50 rounded-2xl">
//               <div className="w-8 h-8 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-black">
//                 <BarChart3 className="w-full h-full" />
//               </div>
//               <h3 className="text-lg font-bold text-gray-900 mb-2">No metrics</h3>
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

// new code 

// "use client";

// import React, { useRef, useState } from "react";
// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Settings,
//   BarChart3,
//   Plus,
//   Trash,
//   GripVertical,
//   SettingsIcon,
//   ChevronRight,
//   ChevronLeft,
// } from "lucide-react";

// interface ConversationDashboardProps {
//   isCollapsedSidebar?: boolean;
//   sidebarWidth: string;
//   alertHeight: string;
// }

// export default function ConversationDashboard({
//   isCollapsedSidebar = false,
//   sidebarWidth,
//   alertHeight,
// }: ConversationDashboardProps) {
//   const [agentFilter, setAgentFilter] = useState("all-agents");
//   const [timeFilter, setTimeFilter] = useState("last-month");
//   const [selectedMetric, setSelectedMetric] = useState<number | null>(null);
//   const [settingsOpen, setSettingsOpen] = useState(false);

//   const metrics = [
//     { title: "Number of calls", value: "0" },
//     { title: "Average duration", value: "0:00" },
//     { title: "Total cost", value: "0", suffix: "credits" },
//     { title: "Average cost", value: "0", suffix: "credits/call" },
//     { title: "Total LLM cost", value: "$0.00" },
//     { title: "Average LLM cost", value: "$0.00", suffix: "/min" },
//   ];

//   const scrollRef = useRef<HTMLDivElement>(null);

//   const scroll = (direction: "left" | "right") => {
//     if (scrollRef.current) {
//       const scrollAmount = 220; // Scroll by the width of a card plus gap
//       scrollRef.current.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="w-full bg-gray-50/30">
//       {/* Header */}
//       <div>
//         <div className="max-w-7xl mx-auto px-2 py-4">
//           <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
//             {/* Active Calls */}
//             <div className="flex items-center border border-gray-400 py-2 px-3 rounded-3xl space-x-2 font-semibold mb-4 sm:mb-0">
//               <div className="w-2 h-2 bg-black rounded-full"></div>
//               <span className="text-sm text-gray-800">Active calls:</span>
//               <span className="text-sm font-bold">0</span>
//             </div>

//             {/* Settings Dialog */}
//             <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
//               <DialogTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   className="h-10 w-10 p-0 sm:mr-5 hover:bg-gray-100 rounded-xl cursor-pointer"
//                 >
//                   <SettingsIcon />
//                 </Button>
//               </DialogTrigger>

//               <DialogContent className="max-w-[95%] sm:max-w-[500px] p-4 sm:p-6 bg-white border border-gray-200 shadow-xl font-waldenburg-ht overflow-y-auto max-h-[90vh] rounded-xl">
//                 <DialogHeader className="pb-4">
//                   <DialogTitle className="flex items-center gap-3 text-lg font-semibold text-gray-900 rounded-2xl">
//                     <Settings className="h-9 w-9 text-gray-700 border border-gray-50 px-2 rounded-lg" />
//                     Dashboard settings
//                   </DialogTitle>
//                   <p className="text-sm text-gray-500 font-semibold mt-2">
//                     Configure custom dashboard charts to better suit your needs.
//                   </p>
//                 </DialogHeader>

//                 <div className="space-y-4">
//                   <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-2 rounded-xl hover:bg-gray-50 cursor-pointer space-y-2 sm:space-y-0">
//                     <div className="flex items-center gap-3">
//                       <div className="w-7 h-7 bg-white p-1 rounded text-black">
//                         <BarChart3 className="w-full h-full bg-white" />
//                       </div>
//                       <div>
//                         <p className="font-medium text-gray-900">
//                           Overall success rate
//                         </p>
//                         <p className="text-sm text-gray-500">
//                           Conversation success chart
//                         </p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-2 self-end sm:self-auto">
//                       <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:bg-gray-100 rounded-xl">
//                         <Trash className="h-3 w-3 text-gray-700" />
//                       </Button>
//                       <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:bg-gray-100 rounded-xl">
//                         <GripVertical className="h-7 w-7 text-gray-700" />
//                       </Button>
//                     </div>
//                   </div>

//                   <button className="w-full">
//                     <div className="flex items-center py-1 px-2 rounded-xl border border-gray-300 space-x-2 font-semibold hover:bg-gray-50 text-gray-800 w-full h-10 justify-center sm:justify-start">
//                       <Plus className="h-3 w-3 mr-1" />
//                       Add chart
//                     </div>
//                   </button>
//                 </div>
//               </DialogContent>
//             </Dialog>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
//         {/* Workspace Header */}
//         <div className="mb-8">
//           <p className="text-sm text-gray-500 font-medium mb-1">My Workspace</p>
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//             <h5 className="font-waldenburg-ht text-2xl md:text-3xl font-bold text-gray-alpha-950">
//               Good Morning, Gurmeet
//             </h5>

//             {/* Dropdowns */}
//             <div className="flex flex-col sm:flex-row sm:space-x-2 gap-2 w-full sm:w-auto mt-4 sm:mt-0">
//               <Select value={agentFilter} onValueChange={setAgentFilter}>
//                 <SelectTrigger className="w-full sm:w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
//                   <SelectValue placeholder="All agents" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
//                   <SelectItem value="all-agents">All agents</SelectItem>
//                   <SelectItem value="active-agents">Active agents</SelectItem>
//                   <SelectItem value="inactive-agents">Inactive agents</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select value={timeFilter} onValueChange={setTimeFilter}>
//                 <SelectTrigger className="w-full sm:w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
//                   <SelectValue placeholder="Last month" />
//                 </SelectTrigger>
//                 <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
//                   <SelectItem value="last-month">Last month</SelectItem>
//                   <SelectItem value="last-week">Last week</SelectItem>
//                   <SelectItem value="last-3-months">Last 3 months</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </div>

//         {/* Metrics Section */}
//         <div className="relative p-2 sm:p-6">
//           <h2 className="text-2xl font-bold mb-4">Dashboard Metrics</h2>

//           {/* Scroll arrows (hidden on small screens, visible on sm and above) */}
//           <div className="hidden sm:flex justify-between absolute w-full top-1/2 -translate-y-1/2 px-2 z-10">
//             <button onClick={() => scroll("left")} className="bg-white shadow p-1 rounded-full ">
//               <ChevronLeft />
//             </button>
//             <button onClick={() => scroll("right")} className="bg-white shadow p-1 rounded-full">
//               <ChevronRight />
//             </button>
//           </div>

//           {/* Scrollable metric cards */}
//           <div
//             ref={scrollRef}
//             className="flex gap-4 py-2 px-1 w-full max-w-full overflow-x-hidden scroll-smooth"
//           >
//             {metrics.map((metric, index) => {
//               const isSelected = selectedMetric === index;
//               return (
//                 <Card
//                   key={index}
//                   onClick={() =>
//                     setSelectedMetric(selectedMetric === index ? null : index)
//                   }
//                   className={cn(
//                     "min-w-[220px] flex-shrink-0 cursor-pointer rounded-2xl transition",
//                     isSelected
//                       ? "border-black outline outline-black"
//                       : "border-gray-200"
//                   )}
//                 >
//                   <CardContent className="p-4">
//                     <div className="flex items-center justify-between mb-2">
//                       <p className="text-sm text-gray-500 font-medium">
//                         {metric.title}
//                       </p>
//                       {isSelected && (
//                         <div className="w-5 h-5 text-black">
//                           <svg
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="w-full h-full"
//                             fill="none"
//                             stroke="currentColor"
//                             strokeWidth="2.2"
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             viewBox="0 0 24 24"
//                           >
//                             <circle cx="12" cy="12" r="10" />
//                             <path d="M9 12l2 2 4-4" />
//                           </svg>
//                         </div>
//                       )}
//                     </div>
//                     <div className="flex items-baseline">
//                       <p className="text-2xl font-bold text-gray-900">
//                         {metric.value}
//                       </p>
//                       {metric.suffix && (
//                         <span className="text-md font-bold ml-1">
//                           {metric.suffix}
//                         </span>
//                       )}
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </div>
//         </div>

//         {/* No metrics fallback */}
//         <Card className="border border-gray-100 bg-gray-50 mt-6">
//           <CardContent className="p-8 text-center bg-gray-50 rounded-2xl">
//             <div className="w-8 h-8 bg-white p-1 border border-gray-100 rounded mx-auto mb-4 text-black">
//               <BarChart3 className="w-full h-full bg-white" />
//             </div>
//             <h3 className="font-waldenburg-ht text-lg font-bold text-gray-900 mb-2">
//               No metrics
//             </h3>
//             <p className="text-sm text-gray-400 font-medium mb-6 max-w-sm mx-auto">
//               Once you create an agent, you will be able to track metrics here.
//             </p>
//             <Button className="bg-black hover:bg-gray-800 text-white rounded-xl">
//               Create an agent
//             </Button>
//           </CardContent>
//         </Card>

//         {/* Overall success rate */}
//         <div className="mt-8">
//           <div className="flex items-center mb-4">
//             <div className="w-8 h-8 rounded-full border-4 border-gray-200 mr-3 flex items-center justify-center">
//               <div className="w-5.5 h-5.5 bg-white rounded-full"></div>
//             </div>
//             <h2 className="font-waldenburg-ht text-xl font-bold text-foreground">
//               Overall success rate
//             </h2>
//           </div>
//           <Card className="border border-gray-100">
//             <CardContent className="py-16 text-center bg-gray-50 rounded-2xl">
//               <div className="w-8 h-8 bg-white p-1 border-gray-100 shadow-sm rounded mx-auto mb-4 text-black">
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

// new for left & right arrow 
"use client";

import React, { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  Settings,
  BarChart3,
  Plus,
  Trash,
  GripVertical,
  SettingsIcon,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

interface ConversationDashboardProps {
  isCollapsedSidebar?: boolean;
  sidebarWidth: string;
  alertHeight: string;
}

export default function ConversationDashboard({
  isCollapsedSidebar = false,
  sidebarWidth,
  alertHeight,
}: ConversationDashboardProps) {
  const [agentFilter, setAgentFilter] = useState("all-agents");
  const [timeFilter, setTimeFilter] = useState("last-month");
  const [selectedMetric, setSelectedMetric] = useState<number | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // NEW STATES to track if we can scroll left or right
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const metrics = [
    { title: "Number of calls", value: "0" },
    { title: "Average duration", value: "0:00" },
    { title: "Total cost", value: "0", suffix: "credits" },
    { title: "Average cost", value: "0", suffix: "credits/call" },
    { title: "Total LLM cost", value: "$0.00" },
    { title: "Average LLM cost", value: "$0.00", suffix: "/min" },
  ];

  const scrollRef = useRef<HTMLDivElement>(null);

  // Function to check scroll position and update arrow visibility
  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth);
  };

  // Scroll function to scroll left or right and check scroll after
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 220; // width of one card plus gap
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });

      // Delay checkScroll to after smooth scroll animates
      setTimeout(checkScroll, 300);
    }
  };

  // On mount and on scroll update arrow visibility
  useEffect(() => {
    checkScroll();

    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  return (
    <div className="w-full bg-gray-50/30">
      {/* Header */}
      <div>
        <div className="max-w-7xl mx-auto px-2 py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
            {/* Active Calls */}
            <div className="flex items-center border border-gray-400 py-2 px-3 rounded-3xl space-x-2 font-semibold mb-4 sm:mb-0">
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
                  className="h-10 w-10 p-0 sm:mr-5 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  <SettingsIcon />
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-[95%] sm:max-w-[500px] p-4 sm:p-6 bg-white border border-gray-200 shadow-xl font-waldenburg-ht overflow-y-auto max-h-[90vh] rounded-xl">
                <DialogHeader className="pb-4">
                  <DialogTitle className="flex items-center gap-3 text-lg font-semibold text-gray-900 rounded-2xl">
                    <Settings className="h-9 w-9 text-gray-700 border border-gray-50 px-2 rounded-lg" />
                    Dashboard settings
                  </DialogTitle>
                  <p className="text-sm text-gray-500 font-semibold mt-2">
                    Configure custom dashboard charts to better suit your needs.
                  </p>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between py-2 px-2 rounded-xl hover:bg-gray-50 cursor-pointer space-y-2 sm:space-y-0">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 bg-white p-1 rounded text-black">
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
                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0 hover:bg-gray-100 rounded-xl"
                      >
                        <Trash className="h-3 w-3 text-gray-700" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-10 w-10 p-0 hover:bg-gray-100 rounded-xl"
                      >
                        <GripVertical className="h-7 w-7 text-gray-700" />
                      </Button>
                    </div>
                  </div>

                  <button className="w-full">
                    <div className="flex items-center py-1 px-2 rounded-xl border border-gray-300 space-x-2 font-semibold hover:bg-gray-50 text-gray-800 w-full h-10 justify-center sm:justify-start">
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Workspace Header */}
        <div className="mb-8">
          <p className="text-sm text-gray-500 font-medium mb-1">My Workspace</p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h5 className="font-waldenburg-ht text-2xl md:text-3xl font-bold text-gray-alpha-950">
              Good Morning, Gurmeet
            </h5>

            {/* Dropdowns */}
            <div className="flex flex-col sm:flex-row sm:space-x-2 gap-2 w-full sm:w-auto mt-4 sm:mt-0">
              <Select value={agentFilter} onValueChange={setAgentFilter}>
                <SelectTrigger className="w-full sm:w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
                  <SelectValue placeholder="All agents" />
                </SelectTrigger>
                <SelectContent className="bg-gray-50 border border-gray-200 rounded-lg shadow-md">
                  <SelectItem value="all-agents">All agents</SelectItem>
                  <SelectItem value="active-agents">Active agents</SelectItem>
                  <SelectItem value="inactive-agents">Inactive agents</SelectItem>
                </SelectContent>
              </Select>

              <Select value={timeFilter} onValueChange={setTimeFilter}>
                <SelectTrigger className="w-full sm:w-32 h-9 border border-[rgb(0 0 29 / 7%)] rounded-lg hover:bg-gray-50 cursor-pointer">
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

        {/* Metrics Section */}
        <div className="relative p-2 sm:p-6">
          <h2 className="text-2xl font-bold mb-4">Dashboard Metrics</h2>

          {/* Scroll arrows: visible only if can scroll left or right */}
          {(canScrollLeft || canScrollRight) && (
            <div className="hidden sm:flex justify-between absolute w-full top-1/2 -translate-y-1/2 px-2 z-10 pointer-events-none">
              {canScrollLeft ? (
                <button
                  onClick={() => scroll("left")}
                  className="bg-white shadow p-1 rounded-full pointer-events-auto"
                >
                  <ChevronLeft />
                </button>
              ) : (
                <div></div>
              )}

              {canScrollRight && (
                <button
                  onClick={() => scroll("right")}
                  className="bg-white shadow p-1 rounded-full pointer-events-auto"
                >
                  <ChevronRight />
                </button>
              )}
            </div>
          )}

          {/* Scrollable metric cards */}
          <div
            ref={scrollRef}
            className="flex gap-4 py-2 px-1 w-full max-w-full overflow-x-hidden scroll-smooth"
          >
            {metrics.map((metric, index) => {
              const isSelected = selectedMetric === index;
              return (
                <Card
                  key={index}
                  onClick={() =>
                    setSelectedMetric(selectedMetric === index ? null : index)
                  }
                  className={cn(
                    "min-w-[220px] flex-shrink-0 cursor-pointer rounded-2xl transition",
                    isSelected
                      ? "border-black outline outline-black"
                      : "border-gray-200"
                  )}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-gray-500 font-medium">
                        {metric.title}
                      </p>
                      {isSelected && (
                        <div className="w-5 h-5 text-black">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-full h-full"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            viewBox="0 0 24 24"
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

        {/* No metrics fallback */}
        <Card className="border border-gray-100 bg-gray-50 mt-6">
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
            <Button className="bg-black hover:bg-gray-800 text-white rounded-xl">
              Create an agent
            </Button>
          </CardContent>
        </Card>

        {/* Overall success rate */}
        <div className="mt-8">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 rounded-full border-4 border-gray-200 mr-3 flex items-center justify-center">
              <div className="w-5.5 h-5.5 bg-white rounded-full"></div>
            </div>
            <h2 className="font-waldenburg-ht text-xl font-bold text-foreground">
              Overall success rate
            </h2>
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
