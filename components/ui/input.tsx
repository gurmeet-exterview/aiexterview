import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  containerClass?: string;
}


const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, startIcon, endIcon, containerClass, ...props }, ref) => {
    return (
      <div className={cn(["relative flex items-center rounded-lg"], containerClass)}>
        {startIcon}
        {type == "textarea" ? ( 
          <textarea
            className={cn(
              "flex h-[42px] w-full rounded-lg border border-gray-300 p-2 text-base file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus:outline-none focus:ring-0",
              className
            )}
            ref={ref as React.Ref<HTMLTextAreaElement>}
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : 
          <input
            type={type}
            className={cn(
              "flex h-[42px] w-full rounded-lg border border-gray-300 p-2 text-base file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus:outline-none focus:ring-0",
              className
            )}
            ref={ref}
            {...props}
          />
        }
        {endIcon}
      </div>
    )
  }
)
Input.displayName = "Input"

export { Input }
