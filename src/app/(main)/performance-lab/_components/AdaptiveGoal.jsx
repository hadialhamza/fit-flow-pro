import SectionTitle from "@/components/ui/SectionTitle";
import { CheckCircle2, Target, TrendingUp } from "lucide-react";
import React from "react";

export default function AdaptiveGoal() {
  return (
    <section className="py-16 px-6 lg:px-8 bg-background text-foreground">
      <SectionTitle
        tag="Goal"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="Adaptive Goal Engine"
        subtitle="Goals that evolve with you. Our intelligent system adjusts targets based on your consistency, progress, and performance trends."
        align="center"
        className="mb-8"
      />

      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Weekly Goal Card */}
          <div className="bg-secondary border border-border hover:border-primary/30 rounded-[var(--radius)] p-8 transition-all hover:shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  Weekly Workout Goal
                </h3>
                <p className="text-sm text-muted-foreground">
                  Active this week
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-1">
                  5
                </div>
                <div className="text-xs text-muted-foreground">
                  Target
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">
                  3
                </div>
                <div className="text-xs text-muted-foreground">
                  Completed
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-1">
                  2
                </div>
                <div className="text-xs text-muted-foreground">
                  Remaining
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-muted-foreground">
                  Progress
                </span>
                <span className="text-xl font-bold">60%</span>
              </div>
              <div className="h-3 bg-background border border-border rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-linear-to-r from-cyan-400/60 to-emerald-500 rounded-full transition-all" />
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-14.5">
              You're 60% there. Complete 2 more sessions by Sunday to maintain
              your streak.
            </p>

            {/* Days */}
            <div className="grid grid-cols-7 gap-2">
              {[
                { day: "M", done: true },
                { day: "T", done: true },
                { day: "W", done: false },
                { day: "T", done: true },
                { day: "F", done: false },
                { day: "S", done: false },
                { day: "S", done: false },
              ].map((d, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center border ${d.done
                    ? "bg-primary/10 border-primary/30"
                    : "bg-background border-border"
                    }`}
                >
                  <span
                    className={`text-xs ${d.done ? "text-primary" : "text-muted-foreground"
                      }`}
                  >
                    {d.day}
                  </span>
                  {d.done && (
                    <CheckCircle2 className="w-3 h-3 text-primary mt-1" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Goal Card */}
          <div className="bg-secondary border border-border hover:border-purple-400/30 rounded-[var(--radius)] p-8 transition-all hover:shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-purple-400/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  Monthly Calorie Goal
                </h3>
                <p className="text-sm text-muted-foreground">
                  Target: 12,000 cal
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6 text-center">
              <div>
                <div className="text-3xl font-bold mb-1">
                  12K
                </div>
                <div className="text-xs text-muted-foreground">
                  Target
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">
                  9.8K
                </div>
                <div className="text-xs text-muted-foreground">
                  Burned
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-1">
                  2.2K
                </div>
                <div className="text-xs text-muted-foreground">
                  Remaining
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-muted-foreground">
                  Monthly Progress
                </span>
                <span className="text-xl font-bold">82%</span>
              </div>
              <div className="h-3 bg-background border border-border rounded-full overflow-hidden">
                <div className="h-full w-[82%] bg-linear-to-r from-purple-500 to-pink-500 rounded-full transition-all" />
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              Strong progress! On track to exceed your monthly target.
            </p>

            {/* Adaptive Insight */}
            <div className="bg-background border border-accent/30 rounded-[var(--radius)] p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 p-2 rounded-lg bg-accent/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="text-sm font-semibold mb-1">
                    Adaptive Recommendation
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Based on your consistency, we recommend increasing next
                    month's target to 14,000 calories for continued progress.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-7 bg-secondary border border-border rounded-[var(--radius)] p-6">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-sm text-muted-foreground mb-2">
                Goal Completion Rate
              </div>
              <div className="text-3xl font-bold mb-1">
                94%
              </div>
              <div className="text-xs text-primary">
                +8% vs last month
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-2">
                Avg Weekly Consistency
              </div>
              <div className="text-3xl font-bold mb-1">
                4.6/5
              </div>
              <div className="text-xs text-primary">
                Above target
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground mb-2">
                Streak Maintained
              </div>
              <div className="text-3xl font-bold mb-1">
                12 Days
              </div>
              <div className="text-xs text-fuchsia-600/80">
                Current record: 28 days
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}