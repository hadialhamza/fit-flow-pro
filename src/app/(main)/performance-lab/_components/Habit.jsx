import SectionTitle from "@/components/ui/SectionTitle";
import { AlertCircle, Clock, Flame } from "lucide-react";
import React from "react";

export default function Habit() {

  const streakDays = [
    { day: "M", completed: true },
    { day: "T", completed: true },
    { day: "W", completed: true },
    { day: "T", completed: true },
    { day: "F", completed: true },
    { day: "S", completed: true },
    { day: "S", completed: true },
  ];

  return (
    <section className="py-16 px-6 bg-background text-foreground">
      <SectionTitle
        tag="Habit Tracker"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="Consistency Builds Momentum"
        subtitle="Track your streak and maintain the compound effect of daily
          discipline."
        align="center"
        className="mb-8"
      />

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="relative bg-secondary border border-border rounded-[var(--radius)] p-8 transition-all hover:shadow-xl">

          <div className="absolute inset-0 bg-linear-to-br from-orange-500/10 via-transparent to-red-500/10 animate-pulse"></div>

          {/* Streak Display */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-28 h-28 rounded-full bg-linear-to-br from-orange-500/70 to-red-500/90 text-accent-foreground shadow-2xl shadow-orange-500/70 relative mb-6">
              <Flame className="w-14 h-14" />
            </div>

            <div className="text-5xl font-bold mb-2">
              7
            </div>
            <div className="text-lg font-medium text-muted-foreground">
              Day Streak
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              Keep it going!
            </div>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-3 mb-8">
            {streakDays.map((item, i) => (
              <div
                key={i}
                className={`aspect-square rounded-[var(--radius)] flex flex-col items-center justify-center border transition relative overflow-hidden ${item.completed
                  ? "bg-linear-to-br from-orange-500/20 to-red-500/20 border-accent/20"
                  : "bg-muted border-border"
                  }`}
              >
                <span className="text-sm font-medium mb-1.5">
                  {item.day}
                </span>
                <Flame
                  className={`w-4 h-4 ${item.completed
                    ? "text-accent"
                    : "text-muted-foreground"
                    }`}
                />
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-linear-to-r from-transparent via-accent/60 to-transparent mb-8" />

          {/* Urgency Message */}
          <div className="bg-accent/10 border border-accent/30 rounded-[var(--radius)] p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-[var(--radius)] bg-accent/70 text-accent-foreground flex items-center justify-center p-3">
                <AlertCircle className="w-5 h-5" />
              </div>

              <div>
                <h4 className="font-semibold mb-1">
                  Complete 1 more session to maintain streak
                </h4>
                <p className="text-sm text-muted-foreground">
                  You're on a 7-day roll. Don't break the chain—complete
                  today's workout to keep your momentum alive.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Milestone Progress Card */}
        <div className="bg-secondary border border-border rounded-[var(--radius)] p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              Next Milestone
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>
                3 days away
              </span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                Progress to 10-day streak
              </span>
              <span className="text-sm font-semibold">
                7/10 days
              </span>
            </div>

            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div className="h-full w-[70%] bg-linear-to-r from-orange-500/70 to-red-500/80 rounded-full transition-all"></div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-background border border-border rounded-[var(--radius)]">
              <div className="text-2xl mb-1">
                🔥
              </div>
              <div className="text-xs text-muted-foreground">
                Current
              </div>
              <div className="text-sm font-bold">
                7 days
              </div>
            </div>

            <div className="text-center p-4 bg-accent/10 border border-accent/30 rounded-[var(--radius)]">
              <div className="text-2xl mb-1">
                🎯
              </div>
              <div className="text-xs text-muted-foreground">
                Next
              </div>
              <div className="text-sm font-bold text-accent">
                10 days
              </div>
            </div>

            <div className="text-center p-4 bg-background border border-border rounded-[var(--radius)]">
              <div className="text-2xl mb-1">
                👑
              </div>
              <div className="text-xs text-muted-foreground">
                Record
              </div>
              <div className="text-sm font-bold">
                28 days
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-secondary border border-border rounded-[var(--radius)] p-6 text-center">
            <div className="text-3xl font-bold text-foreground mb-1">
              94%
            </div>
            <div className="text-sm text-muted-foreground">
              Weekly adherence rate
            </div>
          </div>

          <div className="bg-secondary border border-border rounded-[var(--radius)] p-6 text-center">
            <div className="text-3xl font-bold text-foreground mb-1">
              23
            </div>
            <div className="text-sm text-muted-foreground">
              Total streaks maintained
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}