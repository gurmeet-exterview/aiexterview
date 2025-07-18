"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import { createColumnHelper, ColumnDef, Table, Row } from "@tanstack/react-table"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { ReusableTable } from "../common/table"

interface Candidate {
  name: string
  email: string
  avatar: string
}

interface Interview {
  id?: string
  _id?: string
  uId?: string
  candidate?: Candidate
  fullName?: string
  emailAddress?: string
  role?: string
  slot?: string
  dateAndTime?: string
  status?: string
  interviewerName?: string
  recruiterName?: string
  verdict?: string
  candidateInterviewLink?: string
  interviewerInterviewLink?: string
}

// Example status update API call

const columnHelper = createColumnHelper<Interview>()

export function InterviewTable() {
  const [selectedTab, setSelectedTab] = useState("Scheduled")       
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(4)
  const [interviews, setInterviews] = useState<Interview[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadInterviews = useCallback(
    async (pageToLoad: number, selectedTab: string) => {
      // If we already cached this page, use it
      setIsLoading(true)
      setError(null)
      try {
        
      } catch (err) {
        console.error(err)
        setError("Failed to load interviews")
      } finally {
        setIsLoading(false)
      }
    },
    [selectedTab, pageSize,],
  )

  useEffect(() => {
    loadInterviews(page, selectedTab)
  }, [loadInterviews, page, selectedTab])

  // Define your columns to pass into ReusableTable
  const columns = useMemo<ColumnDef<Interview, any>[]>(
    () => {
      const baseColumns = [
        // Row selection (check box) column
        {
          id: "select",
          header: ({ table }: { table: Table<Interview> }) => (
            <input
              type="checkbox"
              checked={table.getIsAllPageRowsSelected()}
              onChange={table.getToggleAllPageRowsSelectedHandler()}
            />
          ),
          cell: ({ row }: { row: Row<Interview> }) => (
            <input
              type="checkbox"
              checked={row.getIsSelected()}
              onChange={row.getToggleSelectedHandler()}
            />
          ),
        },
        // ID
        columnHelper.accessor("uId", {
          header: "ID",
          cell: (info) => <span className="font-medium">{info.getValue()}</span>,
        }),
    
        // Candidate name
        columnHelper.accessor("fullName", {
          header: "Candidate",
          cell: (info) => {
            const row = info.row.original
            return (
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full overflow-hidden">
                  <Image
                    src="/placeholder.svg"
                    alt={row.fullName || "Candidate"}
                    width={35}
                    height={35}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">{row.fullName}</span>
                  <span className="text-xs text-muted-foreground">{row.emailAddress}</span>
                </div>
              </div>
            )
          },
        }),
    
        // Job Role
        columnHelper.accessor("role", {
          header: "Job Role",
        }),
    
        // Slot
        columnHelper.accessor("slot", {
          header: "Slots",
        }),
    
        // Status
        columnHelper.accessor("status", {
          header: "Status",
          cell: (info) => {
            const status = info.getValue<string>()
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
                {status || "N/A"}
              </Badge>
            )
          },
        }),
    
        // Recruiter
        columnHelper.accessor("recruiterName", {
          header: "Recruiter",
        }),
    
        // Verdict
        columnHelper.accessor("verdict", {
          header: "Verdict",
          cell: (info) => {
            const verdict = info.getValue<string>()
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
                {verdict || "N/A"}
              </Badge>
            )
          },
        }),
      ]

      // Only add the Join link column if selectedTab is "Scheduled"
      if (selectedTab === "Scheduled") {
        baseColumns.push(
          columnHelper.accessor("interviewerInterviewLink", {
            header: "Link",
            cell: (info) => {
              const value = info.getValue()
              return <a 
                href={value} target="_blank" 
                className="bg-blue-600 text-white py-2 px-4 rounded-3xl transition-all ease-in"
              >
                Join
              </a>
            },
          })
        )
      }

      return baseColumns
    },
    [selectedTab], // Add selectedTab as a dependency
  )
  

  if (error) {
    return <div>Error: {error}</div>
  }

  return (
    <Card className="rounded-2xl">
      {/* Header + Tabs */}
      <CardHeader className="px-6 py-4 border-b-2 border-[#E5E5E5]">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Interviews</CardTitle>
          <Tabs
            className="w-auto rounded-xl"
            value={selectedTab}
            onValueChange={(value: any) => {
              setSelectedTab(value)
              setPage(1)
            }}
          >
            <TabsList className="h-auto p-0 bg-[#FAFAFA] rounded-xl border-2 border-[#E5E5E5] overflow-hidden">
              <TabsTrigger
                value="Scheduled"
                className="px-4 py-2 text-base font-medium border-r border-[#E5E5E5] data-[state=active]:bg-white data-[state=inactive]:bg-transparent"
              >
                Scheduled
              </TabsTrigger>
              <TabsTrigger
                value="Accepted"
                className="px-4 py-2 text-base font-medium border-x border-[#E5E5E5] data-[state=active]:bg-white data-[state=inactive]:bg-transparent"
              >
                Accepted
              </TabsTrigger>
              <TabsTrigger
                value="Completed"
                className="px-4 py-2 text-base font-medium border-l border-[#E5E5E5] data-[state=active]:bg-white data-[state=inactive]:bg-transparent"
              >
                Completed
              </TabsTrigger>
              <TabsTrigger
                value="Cancelled"
                className="px-4 py-2 text-base font-medium border-l border-[#E5E5E5] data-[state=active]:bg-white data-[state=inactive]:bg-transparent"
              >
                Cancelled
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>

      {/* Reusable Table */}
      <ReusableTable<Interview>
        data={interviews}
        columns={columns}
        page={page}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={setPage}
        isLoading={isLoading}
        tableHeight="min-h-[300px]"
      />
    </Card>
  )
}
