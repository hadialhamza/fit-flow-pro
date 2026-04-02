"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Calendar } from "@/components/ui/Calendar";
import { motion, AnimatePresence } from "motion/react";

export function DatePicker({
  date,
  setDate,
  placeholder = "Pick a date",
  label,
  fromYear = 1900,
  toYear = new Date().getFullYear(),
  position = "bottom",
  ...props
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef(null);

  // Close when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (selectedDate) => {
    setDate(selectedDate);
    setIsOpen(false);
  };

  return (
    <div className="w-full space-y-1.5" ref={containerRef}>
      {label && (
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label}
        </label>
      )}
      <div className="relative">
        <Button
          variant="outline"
          type="button"
          className={cn(
            "w-full h-11 justify-start text-left font-normal rounded-xl border-input bg-transparent hover:bg-secondary/20",
            !date && "text-muted-foreground",
          )}
          onClick={() => setIsOpen(!isOpen)}
          icon={<CalendarIcon className="mr-2 h-4 w-4" />}
          iconPlacement="left"
        >
          {date ? format(date, "PP") : <span>{placeholder}</span>}
        </Button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 8, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`absolute left-0 sm:left-auto right-0 sm:right-auto bg-background rounded-2xl shadow-lg border border-border ${position === "top" ? "bottom-[110%] mb-2" : "mt-2"}`}
              style={{ zIndex: 9999 }}
            >
              <Calendar
                mode="single"
                selected={date}
                onSelect={handleSelect}
                initialFocus
                captionLayout="dropdown"
                fromYear={fromYear}
                toYear={toYear}
                {...props}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
