"use client"

import { Edit, Pencil } from "lucide-react"
import { Button } from "../ui/button"
import { useState } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { InterviewerEditForm } from "../edit-interviewer-form-curtain";

interface TabNavigationProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function TabNavigation({ activeTab, setActiveTab }: TabNavigationProps) {
  const [isEditOpen, setIsEditOpen] = useState(false)
  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "credits", label: "Credits" },
    { id: "privacypolicy", label: "Privacy Policy" },
    { id: "trustcenter", label: "Trust center" },
    // { id: "password", label: "Change Password" },

    { id: "interview", label: "Interview" },
    { id: "integration", label: "Integration" },
  ]

  return (
    <div className="flex justify-between items-center">
      <div className="bg-white rounded-md px-1 py-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`px-4 py-2 text-sm font-medium rounded-md ${activeTab === tab.id ? "bg-gray-200" : "text-gray-600"
              }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <Button onClick={() => setIsEditOpen(true)} size="sm" className="bg-blue-600 hover:bg-blue-700 text-white h-8 px-3 rounded-2xl gap-1">
        <Edit size={4} />
        Edit
      </Button>

      <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
        <SheetContent className="sm:max-w-md w-full overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Edit Interviewer Details</SheetTitle>
          </SheetHeader>
          <InterviewerEditForm onClose={() => setIsEditOpen(false)} />
        </SheetContent> 
      </Sheet>
    </div>
  )
}

