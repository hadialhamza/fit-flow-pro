'use client'

import SectionTitle from '@/components/ui/SectionTitle'
import {
  Activity,
  Award,
  Calendar,
  Flame,
  Target,
  TrendingUp
} from 'lucide-react'
import React from 'react'

export default function Summary() {

  const stats = [
    {
      icon: Activity,
      value: "28",
      label: "Total Workouts",
      sub: "+6 vs last month",
      gradient: "bg-gradient-to-br from-cyan-500/20 to-cyan-600/20",
      iconColor: "text-cyan-500",
      subColor: "text-primary",
    },
    {
      icon: Flame,
      value: "14.2K",
      label: "Total Calories",
      sub: "+18% increase",
      gradient: "bg-gradient-to-br from-emerald-500/20 to-emerald-600/20",
      iconColor: "text-emerald-500",
      subColor: "text-primary",
    },
    {
      icon: Target,
      value: "89%",
      label: "Avg Consistency",
      sub: "Above 85% target",
      gradient: "bg-gradient-to-br from-purple-500/20 to-purple-600/20",
      iconColor: "text-purple-500",
      subColor: "text-primary",
    },
    {
      icon: Award,
      value: "8 Weeks",
      label: "Best Streak",
      sub: "Personal Record",
      gradient: "bg-gradient-to-br from-orange-500/20 to-orange-600/20",
      iconColor: "text-orange-500",
      subColor: "text-accent",
    },
  ]

  return (
    <section className="py-16 px-6 bg-background">
      <SectionTitle
        tag="Overview"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="This Month At A Glance"
        subtitle="Your complete performance report for April 2026"
        align="center"
        className="mb-8"
      />

      {/* Main Summary Card */}
      <div className="max-w-5xl mx-auto bg-secondary/50 border border-border rounded-3xl p-8 md:p-10 shadow-xl backdrop-blur-xl">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {stats.map((item, i) => (
            <div key={i} className="text-center">

              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 ${item.gradient}`}>
                <item.icon className={`w-8 h-8 ${item.iconColor}`} />
              </div>

              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {item.value}
              </div>

              <div className="text-sm text-muted-foreground">
                {item.label}
              </div>

              <div className={`text-xs mt-1 ${item.subColor}`}>
                {item.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-primary/60 mb-8"></div>

        {/* Detailed Breakdown */}
        <div className="grid md:grid-cols-2 gap-10 mb-6">

          {/* Left Column */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
              Performance Metrics
            </h3>

            <div className="space-y-5">

              {/* Metric 1 */}
              <div className="bg-background border border-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    Workout Completion Rate
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    93%
                  </span>
                </div>

                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-[93%] bg-primary rounded-full"></div>
                </div>
              </div>

              {/* Metric 2 */}
              <div className="bg-background border border-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    Goal Achievement
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    4/4
                  </span>
                </div>

                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full w-full bg-primary rounded-full"></div>
                </div>
              </div>

              {/* Metric 3 */}
              <div className="bg-background border border-border rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    Average Session Duration
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    52 min
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-accent mt-2">
                  <TrendingUp className="w-3 h-3" />
                  <span>+8 minutes vs last month</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground mb-6">
              Weekly Breakdown
            </h3>

            <div className="space-y-4">
              {[
                { week: "Week 1", date: "Apr 1-7", workouts: 6 },
                { week: "Week 2", date: "Apr 8-14", workouts: 7 },
                { week: "Week 3", date: "Apr 15-21", workouts: 8, best: true },
                { week: "Week 4", date: "Apr 22-28", workouts: 7 }
              ].map((week, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${week.best
                    ? "bg-accent/10 border-accent"
                    : "bg-background border-border"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      {week.best ? (
                        <Award className="w-5 h-5 text-accent" />
                      ) : (
                        <Calendar className="w-5 h-5 text-primary" />
                      )}
                    </div>

                    <div>
                      <div className="text-sm font-semibold text-foreground flex items-center gap-2">
                        {week.week}
                        {week.best && (
                          <span className="px-2 py-0.5 bg-accent/20 border border-accent rounded text-xs text-accent">
                            Best
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {week.date}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-bold text-foreground">
                      {week.workouts}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      workouts
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Summary */}
        <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-primary-foreground" />
            </div>

            <div className="flex-1">
              <h4 className="text-lg font-heading font-semibold text-foreground mb-2">
                Monthly Performance Summary
              </h4>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Outstanding month! You maintained an 89% consistency rate and
                exceeded all weekly targets. Week 3 was your strongest
                performance with 8 completed workouts. Your average session
                duration increased significantly, indicating improved
                endurance and commitment.
              </p>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary/20 border border-primary/40 rounded-lg text-xs text-primary font-medium">
                  100% Goal Completion
                </span>
                <span className="px-3 py-1 bg-accent/20 border border-accent/40 rounded-lg text-xs text-accent font-medium">
                  27% Above Average
                </span>
                <span className="px-3 py-1 bg-purple-400/20 border border-purple-500/40 rounded-lg text-xs text-purple-500 font-medium">
                  Personal Best
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}