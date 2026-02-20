"use client";

import { motion } from "motion/react";
import {
  CheckCircle2,
  Circle,
  Flame,
  Droplets,
  Clock,
  Trophy,
} from "lucide-react";

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];
const completedDays = [true, true, true, true, true, true, false];

const StatItem = ({ icon: Icon, iconClass, value, label }) => (
  <div className="flex flex-col items-center gap-0.5 flex-1 py-2.5">
    <Icon className={`w-4 h-4 mb-0.5 ${iconClass}`} />
    <span className="text-sm font-bold text-foreground">{value}</span>
    <span className="text-[11px] text-muted-foreground">{label}</span>
  </div>
);

const WorkoutRow = ({ name, sets, done }) => (
  <div className="flex items-center justify-between py-2 border-b border-border/40 last:border-0">
    <div className="flex items-center gap-2.5">
      {done ? (
        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
      ) : (
        <Circle className="w-4 h-4 text-muted-foreground/35 shrink-0" />
      )}
      <span
        className={`text-sm ${done ? "text-foreground" : "text-muted-foreground"}`}
      >
        {name}
      </span>
    </div>
    <span className="text-xs text-muted-foreground">{sets}</span>
  </div>
);

export default function HeroMockup() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-3 duration-500 delay-100 fill-mode-both flex items-center justify-center lg:justify-end py-6">
      <div className="relative w-full max-w-105">
        <div className="animate-in zoom-in-95 fade-in duration-300 delay-700 fill-mode-both absolute -top-4 right-3 z-10 flex items-center gap-1.5 rounded-xl border border-accent/25 bg-background px-3 py-2 shadow-md text-sm font-semibold">
          <Flame className="w-4 h-4 text-accent" />
          <span className="text-accent">21 Day Streak</span>
        </div>

        <div className="animate-in zoom-in-95 fade-in duration-300 delay-700 fill-mode-both absolute -bottom-4 left-3 z-10 flex items-center gap-1.5 rounded-xl border border-primary/25 bg-background px-3 py-2 shadow-md text-sm font-semibold">
          <Trophy className="w-4 h-4 text-primary" />
          <span className="text-primary">Badge Unlocked!</span>
        </div>

        <div className="w-full rounded-2xl border border-border bg-secondary/50 shadow-xl overflow-hidden">
          <div className="bg-linear-to-r from-primary to-primary/75 px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
                AM
              </div>
              <div>
                <p className="text-white font-semibold text-sm">
                  Alex Mitchell
                </p>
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
                  transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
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
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1"
                >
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
                  <span className="text-[10px] text-muted-foreground">
                    {day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="px-5 pb-4">
            <div className="flex justify-between mb-1.5">
              <span className="text-xs text-muted-foreground">
                Daily Calories
              </span>
              <span className="text-xs font-semibold text-foreground">
                1,250 / 1,600 kcal
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-border overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "78%" }}
                transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
                className="h-full rounded-full bg-linear-to-r from-primary to-primary/70"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
