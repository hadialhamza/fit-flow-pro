"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Flame, Drumstick, Wheat, Droplet } from "lucide-react";
import { cn } from "@/lib/utils";

// Progress Bar Sub-Component
const MacroProgressBar = ({
  label,
  consumed,
  target,
  unit,
  colorClass,
  icon: Icon,
}) => {
  // Prevent division by zero and handle edge cases
  const validTarget = target && target > 0 ? target : 1;
  const percentage = Math.min(
    Math.round((consumed / validTarget) * 100) || 0,
    100,
  );
  const isOverTarget = consumed > target;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="flex items-center gap-1.5 text-foreground">
          <Icon
            className={cn(
              "w-4 h-4",
              colorClass.replace("bg-", "text-").split(" ")[0],
            )}
          />
          {label}
        </span>
        <span className="text-muted-foreground">
          <span
            className={cn(
              isOverTarget
                ? "text-red-500 font-bold"
                : "text-foreground font-bold",
            )}
          >
            {consumed}
          </span>
          <span className="opacity-70">
            {" "}
            / {target}
            {unit}
          </span>
        </span>
      </div>
      <div className="h-2.5 w-full bg-secondary overflow-hidden rounded-full border border-border/50 shadow-inner">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-1000",
            isOverTarget ? "bg-red-500" : colorClass,
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default function DailyMacrosCard({ targets, consumed }) {
  const calPercentage = targets?.calories
    ? Math.min(
        Math.round(((consumed?.calories || 0) / targets.calories) * 100),
        100,
      )
    : 0;

  const isCalOverTarget = (consumed?.calories || 0) > (targets?.calories || 0);

  return (
    <Card className="border-border/50 bg-card/60 backdrop-blur-xl shadow-xl shadow-black/5 overflow-hidden">
      <CardContent className="p-6">
        {/* Top: Calories Ring/Summary */}
        <div className="flex flex-col md:flex-row items-center gap-8 border-b border-border/50 pb-6 mb-6">
          {/* Visual Ring (CSS based) */}
          <div className="relative flex items-center justify-center shrink-0 w-32 h-32">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-secondary"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 56}
                strokeDashoffset={2 * Math.PI * 56 * (1 - calPercentage / 100)}
                className={
                  isCalOverTarget
                    ? "text-red-500 transition-all duration-1000"
                    : "text-primary transition-all duration-1000"
                }
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <Flame
                className={cn(
                  "w-5 h-5 mb-0.5",
                  isCalOverTarget ? "text-red-500" : "text-primary",
                )}
              />
              <span className="text-2xl font-black font-heading leading-none">
                {Math.max(
                  (targets?.calories || 0) - (consumed?.calories || 0),
                  0,
                )}
              </span>
              <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mt-0.5">
                Left
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold font-heading">Daily Calories</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              You have consumed{" "}
              <span className="font-bold text-foreground">
                {consumed?.calories || 0}
              </span>{" "}
              out of your{" "}
              <span className="font-bold text-foreground">
                {targets?.calories || 0}
              </span>{" "}
              kcal goal for the day.
            </p>
            {isCalOverTarget && (
              <div className="inline-block mt-2 px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase rounded-md">
                Goal Exceeded
              </div>
            )}
          </div>
        </div>

        {/* Bottom: Macros Breakdowns */}
        <div className="space-y-5">
          <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-4">
            Macro Breakdown
          </h4>
          <MacroProgressBar
            label="Protein"
            consumed={consumed?.protein || 0}
            target={targets?.protein || 0}
            unit="g"
            colorClass="bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            icon={Drumstick}
          />
          <MacroProgressBar
            label="Carbohydrates"
            consumed={consumed?.carbs || 0}
            target={targets?.carbs || 0}
            unit="g"
            colorClass="bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"
            icon={Wheat}
          />
          <MacroProgressBar
            label="Fats"
            consumed={consumed?.fats || 0}
            target={targets?.fats || 0}
            unit="g"
            colorClass="bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"
            icon={Droplet}
          />
        </div>
      </CardContent>
    </Card>
  );
}
