"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function BmiCard({ bmi, className }) {
  const minBmi = 10;
  const maxBmi = 40;
  const clampedBmi = Math.min(Math.max(bmi, minBmi), maxBmi);

  // Calculate percentage (0 to 1) for gauge needle
  const percent = (clampedBmi - minBmi) / (maxBmi - minBmi);

  // Rotation from -90 to +90 degrees
  const rotation = -90 + percent * 180;

  const getStatus = (val) => {
    if (val < 18.5)
      return {
        label: "Underweight",
        color: "text-blue-500",
        bg: "bg-blue-500/10",
      };
    if (val >= 18.5 && val <= 24.9)
      return {
        label: "Healthy Weight",
        color: "text-green-500",
        bg: "bg-green-500/10",
      };
    if (val >= 25 && val <= 29.9)
      return {
        label: "Overweight",
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
      };
    return { label: "Obese", color: "text-red-500", bg: "bg-red-500/10" };
  };

  const status = getStatus(bmi);

  return (
    <Card
      hoverEffect={true}
      padding="sm"
      className={cn(
        "h-full relative overflow-hidden group border-border/50",
        className,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-70",
          status.bg,
        )}
      />

      <CardContent className="p-4 flex flex-col items-center justify-between h-full relative z-10 w-full">
        <span className="text-base font-bold tracking-wide text-muted-foreground uppercase self-start mb-2">
          BMI Score
        </span>

        <div className="relative w-full max-w-35 aspect-2/1 overflow-hidden flex items-end justify-center">
          {/* Background Arc Guide (Fallback) */}
          <div className="absolute top-0 left-0 w-full h-[200%] rounded-full bg-secondary" />

          {/* Color Segments (CSS conic-gradient on top half) */}
          <div
            className="absolute top-0 left-0 w-full h-[200%] rounded-full"
            style={{
              background:
                "conic-gradient(from 270deg, #3b82f6 0% 14.16%, #22c55e 14.16% 25%, #eab308 25% 33.33%, #ef4444 33.33% 50%, transparent 50% 100%)",
              opacity: 0.85,
            }}
          />

          {/* Inner cutout to make it a ring */}
          <div className="absolute bottom-0 left-[20%] w-[60%] h-[120%] bg-card rounded-t-full" />

          {/* Needle */}
          <motion.div
            className="absolute bottom-0 left-1/2 w-1.5 h-[85%] bg-foreground origin-bottom rounded-full z-10"
            initial={{ rotate: -90 }}
            animate={{ rotate: rotation }}
            transition={{
              type: "spring",
              stiffness: 40,
              damping: 12,
              delay: 0.2,
            }}
            style={{ marginLeft: "-3px" }}
          >
            {/* Center dot */}
            <div className="absolute -bottom-2.5 -left-2.5 w-6 h-6 rounded-full bg-foreground border-4 border-background" />
          </motion.div>
        </div>

        <div className="text-center mt-2">
          <h3 className="text-2xl font-heading font-extrabold tracking-tight text-foreground">
            {bmi}
          </h3>
          <p
            className={cn(
              "text-xs font-bold mt-1 uppercase tracking-wider",
              status.color,
            )}
          >
            {status.label}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
