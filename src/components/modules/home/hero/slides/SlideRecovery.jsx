"use client";

import { motion } from "motion/react";
import { Moon, HeartPulse, BatteryCharging } from "lucide-react";
import { StatItem } from "./SharedComponents";

export const SlideRecovery = () => (
  <div className="flex flex-col h-full bg-background/50">
    <div className="bg-linear-to-r from-indigo-500 to-indigo-700 px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
          <Moon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-white font-semibold text-sm">Recovery Analysis</p>
          <p className="text-white/70 text-xs">Last Night</p>
        </div>
      </div>
      <span className="text-2xl font-bold text-white">92</span>
    </div>

    <div className="px-5 py-6 flex flex-col items-center justify-center gap-4 flex-1">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="currentColor"
            className="text-border"
            strokeWidth="4"
          />
          <motion.circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="currentColor"
            className="text-indigo-500"
            strokeWidth="4"
            strokeDasharray="87.96"
            strokeLinecap="round"
            initial={{ strokeDashoffset: 87.96 }}
            animate={{ strokeDashoffset: 7.03 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            Sleep
          </span>
          <span className="text-xl font-bold text-foreground">7h 45m</span>
        </div>
      </div>
    </div>

    <div className="flex divide-x divide-border border-t border-border bg-background/30 mt-auto">
      <StatItem
        icon={HeartPulse}
        iconClass="text-rose-500"
        value="54 bpm"
        label="resting HR"
      />
      <StatItem
        icon={BatteryCharging}
        iconClass="text-emerald-500"
        value="Optimal"
        label="energy"
      />
    </div>
  </div>
);
