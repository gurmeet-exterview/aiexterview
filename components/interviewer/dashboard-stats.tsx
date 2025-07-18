"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface DashboardData {
  upcomingCount: number
  completedCount: number
  recommendedCount: number
  rejectedCount: number
  earnings?: number
}

export function DashboardStats() {
  const [stats, setStats] = useState<DashboardData>({
    upcomingCount: 0,
    completedCount: 0,
    recommendedCount: 0,
    rejectedCount: 0,
    earnings: 0,
  })

  

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="rounded-2xl border border-gray-100 shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-gray-900">Scheduled</span>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-4xl font-bold text-gray-900">{stats.upcomingCount}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border border-gray-100 shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-gray-900">Completed</span>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-4xl font-bold text-gray-900">{stats.completedCount}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border border-gray-100 shadow-sm">
        <CardContent className="p-6">
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-gray-900">Rejected</span>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-4xl font-bold text-gray-900">{stats.rejectedCount}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="relative rounded-2xl border border-gray-100 shadow-sm bg-primary">
        <CardContent className="p-6 pointer-events-none">
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-white">Earnings</span>
            <div className="flex items-center mt-2">
              <span className="text-4xl font-bold text-gray-900 text-white">₹{0}</span>
            </div>
          </div>
        </CardContent>
        <div className="absolute bottom-2 right-2 bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-md border border-gray-300 shadow-sm">
          Coming Soon
        </div>
      </Card>
    </div>
  )
}
