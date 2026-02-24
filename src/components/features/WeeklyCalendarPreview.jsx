"use client";

import React from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const WEEK = [
  { day: "Mon", status: "done" },
  { day: "Tue", status: "done" },
  { day: "Wed", status: "missed" },
  { day: "Thu", status: "missed" },
  { day: "Fri", status: "done" },
  { day: "Sat", status: "missed" },
  { day: "Sun", status: "missed" },
];

const WeeklyCalendarPreview = ({ onLockedClick }) => {
  return (
    <section className="py-20">
      {/* Heading */}
      <div className="text-center mb-10">
        <h3 className="text-2xl font-heading font-bold mb-2">
          Consistency, visualized
        </h3>
        <p className="text-muted-foreground">
          Small actions. Big results.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto p-6 md:p-8">
        {/* Calendar Row */}
        <div className="grid grid-cols-7 gap-4">
          {WEEK.map((item, i) => (
            <motion.div
              key={item.day}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={onLockedClick}
              className={cn(
                "cursor-pointer rounded-xl border p-4 text-center transition-colors",
                item.status === "done"
                  ? "bg-primary/10 border-primary/30"
                  : "bg-muted/40 border-border"
              )}
            >
              <p className="text-sm font-medium mb-2">{item.day}</p>
              <div
                className={cn(
                  "mx-auto w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold",
                  item.status === "done"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {item.status === "done" ? "✓" : "–"}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Copy */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Most users stay consistent when they can{" "}
            <span className="font-medium text-foreground">
              see their progress
            </span>
            .
          </p>

          <button
            onClick={onLockedClick}
            className="mt-3 text-sm text-primary font-medium hover:underline"
          >
            View your full calendar →
          </button>
        </div>
      </Card>
    </section>
  );
};

export default WeeklyCalendarPreview;