'use client'
import { DashBoardHeader } from "@/components/interviewer/dashboard-header";
import { DashboardStats } from "@/components/interviewer/dashboard-stats";
import { InterviewTable } from "@/components/interviewer/interview-table";
import { ScheduledInterviews } from "@/components/interviewer/scheduled-interviews";

function DashboardPage() {
  return (
    <div>
      <div className="bg-[#ECECEC]">
        <DashBoardHeader tabs={true}/>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3 space-y-4">
            <DashboardStats />
            <InterviewTable />
          </div>
          <div className="lg:col-span-1">
            <ScheduledInterviews />
          </div>
        </div>
      </div>
    </div>
  );
}
export default DashboardPage;