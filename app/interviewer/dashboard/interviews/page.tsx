"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  createColumnHelper,
  ColumnDef,
  RowSelectionState,
} from "@tanstack/react-table";

// The reusable table from your code
import { ReusableTable } from "@/components/common/table";

// UI components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Search, Users, XCircle, CheckCircle, Calendar1 } from "lucide-react";

import { debounce } from "@/utils/debounce";
import { fetchUserAttributes } from "@aws-amplify/auth";
import { fetchInterviews } from "@/services/interviews";
import { DashBoardHeader } from "@/components/interviewer/dashboard-header";
import StatsCard from "./components/stat-card";

/** Example item type (one row). Adapt to match your data. */
interface RowData {
  id: string;
  candidateName: string;
  jobRole: string;
  slot: string;
  status: string;
  recruiterName: string;
  verdict: string;
  lastActivity: string;
}

/**
 * Replaces your "simulated fetch function" with a real POST to /api/interviews.
 * Adjust the payload as needed (dates, interviewerId, etc.).
 */
async function fetchDataFromAPI(
  page: number,
  pageSize: number,
  tab: "all" | "recommended" | "rejected",
  search: string
): Promise<{
  data: RowData[];
  totalPages: number;
  totalItems: number;
}> {
  // Convert the "tab" to a verdict, or leave blank if "all"
  let verdict = "";
  if (tab === "recommended") verdict = "Recommended";
  if (tab === "rejected") verdict = "Rejected";
  // Example: fixed sample fields. Adjust to your scenario.
  // You might also want to handle "search" in the route if desired.
  const user = await fetchUserAttributes()
  const payload = {
    interviewerId: user["custom:ID"],
    status: "Completed",
    verdict, // if tab = "all", this will be "" 
    page,    // current page
    size: pageSize,
    search,  // your search string
    options: ["fullName", "role", "recruiterName"], // fields to search in
  };
  const result = await fetchInterviews({
    status: "Completed",
    interviewerId: user["custom:ID"],
    page: page,
    size: 4,
    verdict: verdict,
  })
  console.log(result, 12345678);
  // const res = await fetch("/api/get-interviews", {
  //   method: "GET",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(payload),
  // });

  // Adjust if your data shape differs from RowData
  return {
    data: result.data.map((doc: any) => ({
      id: doc._id, // Or doc.uId, if you prefer
      candidateName: doc.fullName || "",
      jobRole: doc.role || "",
      slot: new Date(doc.dateAndTime).toLocaleString(), // or doc.slot
      status: doc.status || "",
      recruiterName: doc.recruiterName || "",
      verdict: doc.verdict || "",
      lastActivity: "21:34", // Example placeholder; update if you track it
    })),
    totalPages: result.meta.totalPages,
    totalItems: result.meta.total,
  };
}


const statsData = [
  {
    title: "Total Active Interviews",
    value: 115,
    icon: Users,
    iconColor: "text-blue-600",
    bgColor: "bg-blue-100"
  },
  {
    title: "Accepted",
    value: 45,
    icon: CheckCircle,
    iconColor: "text-green-600",
    bgColor: "bg-green-100"
  },
  {
    title: "Rejected",
    value: 28,
    icon: XCircle,
    iconColor: "text-red-600",
    bgColor: "bg-red-100"
  },
  {
    title: "Pending",
    value: 45,
    icon: Clock,
    iconColor: "text-orange-600",
    bgColor: "bg-orange-100"
  }
];

export default function ParentWithTabsAndSearch() {
  // Table data + states
  const [data, setData] = useState<RowData[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  // Top bar filters: tab & search
  const [tabValue, setTabValue] = useState<"all" | "recommended" | "rejected">(
    "all"
  );
  const [searchValue, setSearchValue] = useState("");

  // 1) Define columns in the parent
  const columnHelper = createColumnHelper<RowData>();
  const columns = useMemo<ColumnDef<RowData, any>[]>(
    () => [
      // Optional: row selection
      {
        id: "select",
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
      },
      columnHelper.accessor("id", {
        header: "ID",
      }),
      columnHelper.accessor("candidateName", {
        header: "Candidate",
      }),
      columnHelper.accessor("jobRole", {
        header: "Job Role",
      }),
      columnHelper.accessor("slot", {
        header: "Slots",
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => {
          const status = info.getValue<string>();
          return (
            <Badge
              variant={
                status === "Completed"
                  ? "outline"
                  : status === "Cancelled"
                    ? "destructive"
                    : "secondary"
              }
              className={
                status === "Completed"
                  ? "bg-green-50 text-green-700 hover:bg-green-50"
                  : status === "Cancelled"
                    ? "bg-red-50 text-red-700 hover:bg-red-50"
                    : ""
              }
            >
              {status}
            </Badge>
          );
        },
      }),
      columnHelper.accessor("recruiterName", {
        header: "Recruiter",
      }),
      columnHelper.accessor("verdict", {
        header: "Verdict",
        cell: (info) => {
          const verdict = info.getValue<string>();
          return (
            <Badge
              variant={
                verdict === "Hired"
                  ? "outline"
                  : verdict === "Rejected"
                    ? "destructive"
                    : "secondary"
              }
              className={
                verdict === "Hired"
                  ? "bg-blue-700 text-white hover:bg-blue-700"
                  : verdict === "Rejected"
                    ? "bg-red-50 text-red-700 hover:bg-red-50"
                    : ""
              }
            >
              {verdict}
            </Badge>
          );
        },
      }),
      columnHelper.accessor("lastActivity", {
        header: "Last Activity",
      }),
    ],
    [columnHelper]
  );

  // 2) Load data from the real API whenever page, tab, or search changes
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const { data, totalPages, totalItems } = await fetchDataFromAPI(
          page,
          pageSize,
          tabValue,
          searchValue
        );
        setData(data);
        setTotalPages(totalPages);
        setTotalItems(totalItems);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [page, pageSize, tabValue, searchValue]);

  const debouncedSearch = useMemo(() =>
    debounce((value: string) => {
      setPage(1);
      setSearchValue(value);
    }, 100),
    []
  );

  // 3) Render the top bar (tabs + search), then the ReusableTable below
  return (
    <div className="">
      <DashBoardHeader tabs={false} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              iconColor={stat.iconColor}
              bgColor={stat.bgColor}
            />
          ))}
        </div>
      {/* The top bar with tabs and a search box */}
      <div className="flex items-center justify-between py-3 rounded-md">
        {/* Tabs on left */}
        <Tabs
          value={tabValue}
          onValueChange={(val) =>
            setTabValue(val as "all" | "recommended" | "rejected")
          }
        >
          <TabsList className="bg-gray-300 rounded-xl border-none rounded-md">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="recommended">Recommended</TabsTrigger>
            <TabsTrigger value="rejected">Rejected</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Search on right */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black" />
            <Input
              type="search"
              placeholder="Search"
              className="w-64 pl-4 py-2 pr-4 rounded-3xl"
              value={searchValue}
              onChange={(e) => debouncedSearch(e.target.value)}
            />
          </div>
          <button className="bg-primary text-white py-2 px-2 rounded-xl" >
            <Calendar1 />
          </button>
        </div>
      </div>

      {/* Our reusable table */}
      <ReusableTable<RowData>
        data={data}
        columns={columns}
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={setPage}
        isLoading={isLoading}
        rowSelection={rowSelection}
        onRowSelectionChange={setRowSelection}
        enableRowSelection
        tableHeight="min-h-[450px]"
      />
    </div>
  );
}


