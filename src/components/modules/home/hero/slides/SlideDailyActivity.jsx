"use client";

import { motion } from "motion/react";
import { Flame, Droplets, Clock } from "lucide-react";
import { StatItem, WorkoutRow } from "./SharedComponents";

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];
const completedDays = [true, true, true, true, true, true, false];

export const SlideDailyActivity = () => (
  <div className="flex flex-col h-full">
    <div className="bg-linear-to-r from-primary to-primary/75 px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
          AM
        </div>
        <div>
          <p className="text-white font-semibold text-sm">Alex Mitchell</p>
          <p className="text-white/70 text-xs">Lean Fit · Week 8</p>
        </div>
      </div>

      <div className="relative w-12 h-12 shrink-0">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="3"
          />
          <motion.circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeDasharray="87.96"
            strokeLinecap="round"
            initial={{ strokeDashoffset: 87.96 }}
            animate={{ strokeDashoffset: 19.35 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold text-white">
          78%
        </span>
      </div>
    </div>

    <div className="flex divide-x divide-border border-b border-border bg-background/30">
      <StatItem
        icon={Flame}
        iconClass="text-accent"
        value="1,250"
        label="kcal"
      />
      <StatItem
        icon={Droplets}
        iconClass="text-sky-500"
        value="2.4L"
        label="water"
      />
      <StatItem
        icon={Clock}
        iconClass="text-primary"
        value="45m"
        label="active"
      />
    </div>

    <div className="px-5 pt-3 pb-1">
      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">
        Today&apos;s Workout
      </p>
      <WorkoutRow name="Push-ups" sets="4 × 12" done={true} />
      <WorkoutRow name="Plank Hold" sets="3 × 60s" done={true} />
      <WorkoutRow name="5km Run" sets="1 × run" done={false} />
    </div>

    <div className="px-5 pt-2 pb-3">
      <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-2">
        This Week
      </p>
      <div className="flex items-center gap-1.5">
        {weekDays.map((day, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full h-5 rounded flex items-center justify-center ${
                completedDays[i]
                  ? "bg-primary text-white"
                  : i === 6
                    ? "border-2 border-dashed border-border"
                    : "bg-border"
              }`}
            >
              {completedDays[i] && (
                <span className="text-[9px] font-bold">✓</span>
              )}
            </div>
            <span className="text-[10px] text-muted-foreground">{day}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="px-5 pb-4 mt-auto">
      <div className="flex justify-between mb-1.5">
        <span className="text-xs text-muted-foreground">Daily Calories</span>
        <span className="text-xs font-semibold text-foreground">
          1,250 / 1,600 kcal
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-border overflow-hidden">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "78%" }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="h-full rounded-full bg-linear-to-r from-primary to-primary/70"
        />
      </div>
    </div>
  </div>
);
