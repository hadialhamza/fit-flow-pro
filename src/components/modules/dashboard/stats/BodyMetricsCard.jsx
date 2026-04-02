"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Flame, Target, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BodyMetricsCard({
  bmr,
  tdee,
  idealWeightMin,
  idealWeightMax,
  currentWeight,
  className,
}) {
  const metrics = [
    {
      label: "BMR",
      value: bmr?.toLocaleString() || "—",
      unit: "kcal",
      icon: Flame,
      color: "text-orange-500",
      iconBg: "bg-orange-500/10 border-orange-500/20",
    },
    {
      label: "TDEE",
      value: tdee?.toLocaleString() || "—",
      unit: "kcal/day",
      icon: Target,
      color: "text-cyan-500",
      iconBg: "bg-cyan-500/10 border-cyan-500/20",
    },
    {
      label: "Ideal Weight",
      value: `${idealWeightMin}–${idealWeightMax}`,
      unit: "kg",
      icon: Scale,
      color: "text-emerald-500",
      iconBg: "bg-emerald-500/10 border-emerald-500/20",
      subtitle: currentWeight ? `Current: ${currentWeight} kg` : null,
    },
  ];

  return (
    <Card
      animate={false}
      hoverEffect={false}
      padding="sm"
      className={cn(
        "h-full relative overflow-hidden border-border/50",
        className
      )}
    >
      <div className="absolute inset-0 bg-linear-to-br from-violet-500/20 to-indigo-500/20 opacity-60" />

      <CardContent className="p-4 relative z-10 h-full flex flex-col">
        <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase opacity-80 mb-3">
          Body Metrics
        </span>

        <div className="flex-1 flex flex-col justify-between gap-2.5">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="flex items-center gap-2.5">
                <div
                  className={cn(
                    "p-1.5 rounded-lg border shrink-0",
                    m.iconBg
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5", m.color)} strokeWidth={2.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-bold text-foreground leading-none">
                      {m.value}
                    </span>
                    <span className="text-[9px] text-muted-foreground font-medium uppercase tracking-tighter opacity-70">
                      {m.unit}
                    </span>
                  </div>
                  <p className="text-[9px] text-muted-foreground font-medium leading-tight mt-0.5 truncate">
                    {m.subtitle || m.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
