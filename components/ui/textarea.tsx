import * as React from "react"

import { cn } from "@/lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[80px] w-full rounded-md border border-gray-50 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        "[&>h1]:text-sm [&>h1]:font-semibold [&>h1]:mt-4 [&>h1]:mb-2",
        "[&>h2]:text-xs [&>h2]:font-medium [&>h2]:mt-3 [&>h2]:mb-2",
        "[&>h3]:text-xs [&>h3]:font-medium [&>h3]:mt-3 [&>h3]:mb-2",
        "[&>p]:text-xs [&>p]:mb-2",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
