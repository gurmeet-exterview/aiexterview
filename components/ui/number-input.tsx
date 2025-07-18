import * as React from "react"
import { ChevronUp, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface NumberInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  containerClass?: string;
}

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  ({ className, containerClass, value, onChange, min, max, ...props }, ref) => {
    const handleIncrement = () => {
      const currentValue = Number(value) || 0
      const maxValue = max ? Number(max) : Infinity
      if (currentValue < maxValue) {
        const newValue = currentValue + 1
        const event = {
          target: { value: String(newValue) }
        } as React.ChangeEvent<HTMLInputElement>
        onChange?.(event)
      }
    }

    const handleDecrement = () => {
      const currentValue = Number(value) || 0
      const minValue = min ? Number(min) : -Infinity
      if (currentValue > minValue) {
        const newValue = currentValue - 1
        const event = {
          target: { value: String(newValue) }
        } as React.ChangeEvent<HTMLInputElement>
        onChange?.(event)
      }
    }

    return (
      <div className={cn("relative flex items-center", containerClass)}>
        <input
          type="number"
          value={value}
          onChange={onChange}
          className={cn(
            "flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-lg ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          ref={ref}
          {...props}
        />
        <div className="absolute right-0 h-full flex flex-col" style={{ width: "24px" }}>
          <button
            type="button"
            onClick={handleIncrement}
            className="flex-1 flex items-center justify-center border-l border-b border-input hover:bg-accent hover:text-accent-foreground rounded-tr-md"
            tabIndex={-1}
          >
            <ChevronUp className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={handleDecrement}
            className="flex-1 flex items-center justify-center border-l border-input hover:bg-accent hover:text-accent-foreground rounded-br-md"
            tabIndex={-1}
          >
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      </div>
    )
  }
)
NumberInput.displayName = "NumberInput"

export { NumberInput } 