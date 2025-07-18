
"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import * as React from "react"
import { DayPicker } from "react-day-picker"
import { isSameDay } from "date-fns"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  components: userComponents,
  ...props
}: CalendarProps) {
  const defaultClassNames = {
  months: "relative flex flex-col sm:flex-row gap-2",
  month: "w-full space-y-4",
  month_caption: "flex items-center justify-center pt-1 pb-4",
  caption_label: "text-xs font-medium mb-1",
  nav: "flex items-center justify-between px-2 mt-2",
  button_previous: cn(
    buttonVariants({ variant: "outline" }),
    "h-6 w-6 bg-transparent p-0 text-muted-foreground/60 hover:text-foreground text-xs"
  ),
  button_next: cn(
    buttonVariants({ variant: "outline" }),
    "h-6 w-6 bg-transparent p-0 text-muted-foreground/60 hover:text-foreground text-xs"
  ),
  weekday: "size-8 p-0 text-[6px] font-medium text-muted-foreground/80",
  day_button:
    "relative flex size-8 items-center justify-center whitespace-nowrap rounded-md p-0 text-xs focus:outline-none data-[selected]:bg-blue-600 data-[selected]:text-white data-[selected]:hover:bg-blue-600 data-[selected]:hover:text-white hover:bg-blue-100 hover:text-blue-700 [&:hover]:bg-blue-100 [&:hover]:text-blue-700",
  day: "size-8 px-0 text-xs",
  range_start: "range-start",
  range_end: "range-end",
  range_middle: "range-middle",
  today: "bg-accent/10",
  outside: "text-muted-foreground/50",
  hidden: "invisible",
  week_number: "size-8 p-0 text-[10px] font-medium text-muted-foreground/80",
}

  const mergedClassNames: typeof defaultClassNames = Object.keys(defaultClassNames).reduce(
    (acc, key) => ({
      ...acc,
      [key]: classNames?.[key as keyof typeof classNames]
        ? cn(
            defaultClassNames[key as keyof typeof defaultClassNames],
            classNames[key as keyof typeof classNames],
          )
        : defaultClassNames[key as keyof typeof defaultClassNames],
    }),
    {} as typeof defaultClassNames,
  )

  const defaultComponents = {
    Chevron: (props: any) => {
      if (props.orientation === "left") {
        return <ChevronLeft size={16} strokeWidth={2} {...props} aria-hidden="true" />
      }
      return <ChevronRight size={16} strokeWidth={2} {...props} aria-hidden="true" />
    },
  }

  const mergedComponents = {
    ...defaultComponents,
    ...userComponents,
  }

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("w-fit", className)}
      classNames={mergedClassNames}
      components={mergedComponents}
      disabled={{ before: new Date() }}
      modifiers={{
        selected: (date) =>
          props.selected instanceof Date && isSameDay(date, props.selected),
      }}
      modifiersClassNames={{
        selected: "bg-blue-600 text-white rounded-md ",
      }}
      modifiersStyles={{}}
      styles={{
        day: { margin: 0 },
      }}
      {...props}
    />
  );
}

Calendar.displayName = "Calendar"

export { Calendar }
