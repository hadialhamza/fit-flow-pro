"use client";

import { useUser } from "@/hooks/useAuth";
import { Sparkles, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

const getBmiStatus = (val) => {
  if (val < 18.5) return { label: "Underweight", color: "text-blue-500" };
  if (val >= 18.5 && val <= 24.9)
    return { label: "Healthy Weight", color: "text-green-500" };
  if (val >= 25 && val <= 29.9)
    return { label: "Overweight", color: "text-yellow-500" };
  return { label: "Obese", color: "text-red-500" };
};

function BmiGauge({ bmi }) {
  const minBmi = 10;
  const maxBmi = 40;
  const clampedBmi = Math.min(Math.max(bmi, minBmi), maxBmi);
  const percent = (clampedBmi - minBmi) / (maxBmi - minBmi);
  const rotation = -90 + percent * 180;
  const status = getBmiStatus(bmi);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <span className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase opacity-70">
        BMI Score
      </span>

      {/* Gauge — matches original BmiCard design */}
      <div className="relative w-32 aspect-2/1 overflow-hidden flex items-end justify-center">
        {/* Background Arc */}
        <div className="absolute top-0 left-0 w-full h-[200%] rounded-full bg-secondary/50" />

        {/* Color Segments (same conic-gradient as original BmiCard) */}
        <div
          className="absolute top-0 left-0 w-full h-[200%] rounded-full"
          style={{
            background:
              "conic-gradient(from 270deg, #3b82f6 0% 14.16%, #22c55e 14.16% 25%, #eab308 25% 33.33%, #ef4444 33.33% 50%, transparent 50% 100%)",
            opacity: 0.85,
          }}
        />

        {/* Inner cutout — bg-card like original */}
        <div className="absolute bottom-0 left-[20%] w-[60%] h-[120%] bg-card rounded-t-full" />

        {/* Needle — thicker like original */}
        <div
          className="absolute bottom-0 left-1/2 w-1 h-[80%] bg-foreground origin-bottom rounded-full z-10"
          style={{
            marginLeft: "-2px",
            transform: `rotate(${rotation}deg)`,
            transition: "transform 1.5s cubic-bezier(0.22, 1, 0.36, 1) 0.2s",
          }}
        >
          {/* Center dot */}
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 rounded-full bg-foreground" />
        </div>
      </div>

      {/* Score + Status */}
      <div className="text-center -mt-1">
        <h3 className="text-2xl font-heading font-bold tracking-tight text-foreground leading-none">
          {bmi}
        </h3>
        <p
          className={cn(
            "text-[10px] font-bold mt-0.5 uppercase tracking-wider",
            status.color,
          )}
        >
          {status.label}
        </p>
      </div>
    </div>
  );
}

function HeaderDate({ date }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2.5 bg-background rounded-xl border border-border shadow-sm">
      <CalendarDays className="w-4 h-4 text-primary" />
      <span className="text-sm font-semibold text-foreground">
        {date}
      </span>
    </div>
  );
}

export default function DashboardHeader({
  icon: Icon,
  category,
  title,
  description,
  rightContent,
  isLoading = false,
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary/10 via-background to-secondary/30 border border-primary/20 shadow-sm p-6">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {Icon && (
              <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-primary/20 text-primary">
                {typeof Icon === "function" ? (
                  <Icon className="w-5 h-5" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </span>
            )}
            {category && (
              <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                {category}
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight text-foreground">
            {title}
          </h1>

          {description && (
            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl">
              {description}
            </p>
          )}
        </div>

        {/* Right side: Actions or Gauge */}
        <div className="flex flex-row items-center gap-8 shrink-0">
          {isLoading ? (
            <div className="flex flex-row items-center gap-4">
              <div className="h-10 w-32 bg-secondary/50 rounded-xl animate-pulse" />
              <div className="h-10 w-32 bg-secondary/50 rounded-xl animate-pulse" />
            </div>
          ) : (
            rightContent
          )}
        </div>
      </div>
    </div>
  );
}

// Export sub-components
export { BmiGauge, HeaderDate };


