"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Scale } from "lucide-react";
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
      hoverEffect={false}
      padding="sm"
      className={cn(
        "h-full relative overflow-hidden border-border/50",
        className,
      )}
    >
      <div className="absolute inset-0 bg-emerald-500/5" />
      <CardContent className="space-y-3 p-4 relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase opacity-80">
            Ideal Weight
          </span>
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Scale className="h-4 w-4" strokeWidth={2.5} />
          </div>
        </div>

        <div className="space-y-3 mt-1">
          <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground/60 mb-0.5 px-0.5">
            <span>{minWeight} kg</span>
            <span>{maxWeight} kg</span>
          </div>

          <div className="relative h-2 w-full bg-secondary/50 rounded-full">
            {/* The healthy range highlight (green bar) */}
            <div
              className="absolute top-0 h-full bg-emerald-500/50 rounded-full"
              style={{
                left: `${healthyLeft}%`,
                width: `${healthyWidth}%`,
              }}
            />

            {/* The current weight pin */}
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-background border-2 border-emerald-500 shadow-xs"
              style={{
                left: `${positionPercent}%`,
                transition: "left 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.3s",
                zIndex: 10
              }}
            />
          </div>

          <p className="text-[10px] text-muted-foreground font-semibold text-center mt-1">
            Current: {" "}
            <span className="text-foreground">
              {currentWeight} kg
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
