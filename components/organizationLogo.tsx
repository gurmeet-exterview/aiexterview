"use client";
import { useSidebar } from "@/components/ui/sidebar"
import { useEffect, useState } from "react";
// Modify the OrgLogo component to check the sidebar state
export default function OrgLogo() {
  const [imageUrl, setImageUrl] = useState("")
  const { state } = useSidebar() // Add this line to get the sidebar state

  // Only render the logo if the sidebar is expanded
  if (state === "collapsed") {
    return null
  }

  return (
    <>
      {imageUrl && (
        <img src={imageUrl || "/placeholder.svg"} alt="eXterview Logo" className=" pt-1.5 mr-20 h-16 w-50 rounded-xl " />
      )}
    </>
  )
}
