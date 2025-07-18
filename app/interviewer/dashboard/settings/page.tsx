'use client';
import withAuth from "@/components/common/protections/auth-guard";
import { TabNavigation } from "@/components/interviewer/tab-interviewer";
import { DashBoardHeader } from "@/components/rockstar/dashboard-header";
import { PasswordTab } from "@/components/settings/tabs/password-tab";
import { ProfileTab } from "@/components/settings/tabs/profile-tab";
import { useState } from "react";

function Page() {
  const [activeTab, setActiveTab] = useState("profile")
  return (
    <div>
      <DashBoardHeader tabs={false} />
      
      <div className="rounded-md shadow-sm ">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

          {activeTab === "profile" && <ProfileTab />}
          {activeTab === "password" && <PasswordTab />}
          
        </div>  
    </div>
  );
}

export default withAuth(Page, ['internal_interviewer'], "/auth/interviewer/signin");

// {activeTab === "credits" && <CreditsTab />}
//           {activeTab === "password" && <PasswordTab />}
//           {activeTab === "interview" && <InterviewTab />}
//           {activeTab === "integration" && <IntegrationTab />}
