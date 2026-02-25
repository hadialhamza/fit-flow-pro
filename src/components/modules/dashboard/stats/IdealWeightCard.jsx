"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Scale } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function IdealWeightCard({
  heightCm,
  currentWeight,
  className,
}) {
  // Height in meters
  const hm = heightCm / 100;

  // ideal min weight = 18.5 * hm * hm
  // ideal max weight = 24.9 * hm * hm
  const minWeight = Math.round(18.5 * hm * hm);
  const maxWeight = Math.round(24.9 * hm * hm);

  // For the scale visual, we show a range slightly wider than the min/max
  const scaleMin = minWeight - 15;
  const scaleMax = maxWeight + 15;

  // Position percentage of current weight on the scale
  const clampedWeight = Math.min(Math.max(currentWeight, scaleMin), scaleMax);
  const positionPercent =
    ((clampedWeight - scaleMin) / (scaleMax - scaleMin)) * 100;

  // The green healthy bar width
  const healthyLeft = ((minWeight - scaleMin) / (scaleMax - scaleMin)) * 100;
  const healthyWidth = ((maxWeight - minWeight) / (scaleMax - scaleMin)) * 100;

  return (
    <Card
      hoverEffect={true}
      padding="sm"
      className={cn(
        "h-full relative overflow-hidden group border-border/50",
        className,
      )}
    >
      <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 to-teal-500/5 opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
      <CardContent className="space-y-3 p-4 relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between">
          <span className="text-base font-bold tracking-wide text-muted-foreground uppercase">
            Ideal Weight
          </span>
          <div className="p-2 rounded-xl bg-linear-to-br from-emerald-500/20 to-teal-500/10 text-emerald-500 border border-emerald-500/20 shadow-xs backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <Scale className="h-5 w-5" strokeWidth={2.5} />
          </div>
        </div>

        <div className="space-y-3 mt-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground mb-1 px-1">
            <span>{minWeight} kg</span>
            <span>{maxWeight} kg</span>
          </div>

          <div className="relative h-2.5 w-full bg-secondary rounded-full">
            {/* The healthy range highlight (green bar) */}
            <div
              className="absolute top-0 h-full bg-emerald-500/60 rounded-full"
              style={{
                left: `${healthyLeft}%`,
                width: `${healthyWidth}%`,
              }}
            />

            {/* The current weight pin */}
            <motion.div
              initial={{ left: "50%" }}
              animate={{ left: `${positionPercent}%` }}
              transition={{
                type: "spring",
                stiffness: 60,
                damping: 15,
                delay: 0.3,
              }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-[3px] border-emerald-500 shadow-sm"
              style={{ zIndex: 10 }}
            />
          </div>

          <p className="text-xs text-muted-foreground font-medium text-center pt-1">
            You are{" "}
            <span className="text-foreground font-bold">
              {currentWeight} kg
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
