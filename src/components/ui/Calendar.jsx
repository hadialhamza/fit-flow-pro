"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import SelectGroup from "@/components/ui/SelectGroup";

function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-4 bg-background border border-border rounded-2xl shadow-xl", className)}
      classNames={{
        months: "relative",
        month: "space-y-4",
        month_caption: "flex justify-center pt-1 relative items-center mb-4 h-9",
        caption_label: "text-sm font-semibold text-foreground hidden", 
        nav: "flex items-center",
        button_previous: cn(
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity absolute left-1 top-1 z-20 flex items-center justify-center cursor-pointer border border-border rounded-md"
        ),
        button_next: cn(
          "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 transition-opacity absolute right-1 top-1 z-20 flex items-center justify-center cursor-pointer border border-border rounded-md"
        ),
        month_grid: "w-full border-collapse",
        weekdays: "flex w-full mb-2",
        weekday: "text-muted-foreground w-9 font-medium text-[0.8rem] text-center flex-1 flex items-center justify-center h-8",
        weeks: "w-full flex flex-col gap-1",
        week: "flex w-full",
        day: "h-9 w-9 p-0 relative flex-1 flex items-center justify-center cursor-pointer rounded-lg",
        day_button: cn(
          "h-8 w-8 p-0 font-normal rounded-lg flex items-center justify-center transition-all",
          "hover:bg-primary/10 hover:text-primary",
          "focus:bg-primary focus:text-primary-foreground",
          "aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:opacity-100"
        ),
        selected: "bg-primary text-primary-foreground hover:bg-primary/90 focus:bg-primary/90",
        today: "text-primary font-bold underline underline-offset-4 decoration-2",
        outside: "text-muted-foreground opacity-20 pointer-events-none",
        disabled: "text-muted-foreground opacity-50 cursor-not-allowed",
        hidden: "invisible",
        dropdowns: "flex items-center gap-1.5 px-8 relative z-30", 
        dropdown_root: "relative flex items-center",
        chevron: "hidden", // Hide default chevrons as our SelectGroup has its own
        ...classNames,
      }}
      components={{
        Chevron: ({ ...props }) => {
          if (props.orientation === "left") {
            return <ChevronLeft className="h-4 w-4" />;
          }
          return <ChevronRight className="h-4 w-4" />;
        },
        Dropdown: ({ value, onChange, options, ...props }) => {
          const selectedValue = value?.toString();
          let selectOptions = options?.map((opt) => ({
            label: opt.label,
            value: opt.value.toString(),
          })) || [];

          // Reverse Year options (if the first option is a year e.g. "1900")
          if (selectOptions.length > 0 && /^\d{4}$/.test(selectOptions[0].value)) {
            // Sort years descending
            selectOptions = [...selectOptions].sort((a, b) => parseInt(b.value) - parseInt(a.value));
          }

          return (
            <SelectGroup
              value={selectedValue}
              onChange={(val) => {
                const event = {
                  target: { value: val },
                };
                onChange?.(event);
              }}
              options={selectOptions}
              className="h-8 py-0 px-2 min-w-28 text-[12px] rounded-lg border-none bg-secondary/50"
              containerClassName="space-y-0"
            />
          );
        },
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
