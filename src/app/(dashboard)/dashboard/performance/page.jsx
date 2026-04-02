"use client";

import React, { useState } from "react";
import {
  useWeeklyReport,
  useMonthlyReport,
  useExerciseBreakdown,
} from "@/hooks/usePerformance";
import {
  PerformanceChart,
  ExercisePieChart,
} from "@/components/modules/dashboard/performance/PerformanceChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  Loader2,
  TrendingUp,
  Calendar,
  Zap,
  Target,
  ArrowUpRight,
  Award,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";

import { StatsCardSkeleton } from "@/components/modules/dashboard/StatsCard";
import StatsCard from "@/components/modules/dashboard/StatsCard";

export default function PerformancePage() {
  const [period, setPeriod] = useState("weekly");
  const weeklyQuery = useWeeklyReport();
  const monthlyQuery = useMonthlyReport();
  const exerciseQuery = useExerciseBreakdown(period);

  const activeQuery = period === "weekly" ? weeklyQuery : monthlyQuery;
  const { data: performanceData, isLoading } = activeQuery;
  const { data: exerciseData, isLoading: isExerciseLoading } = exerciseQuery;

  const summary = performanceData?.summary || {};

  const stats = [
    {
      title: "Total Check-ins",
      value: summary.totalWorkouts || 0,
      icon: Zap,
      index: 0,
      trend: "up",
      change: "5%",
    },
    {
      title: "Calories Burned",
      value: `${(summary.totalCalories || 0).toLocaleString()} kcal`,
      icon: TrendingUp,
      index: 1,
      trend: "up",
      change: "12%",
    },
    {
      title: "Active Days",
      value: `${summary.activeDays || 0} Days`,
      icon: Calendar,
      index: 2,
      trend: "up",
      change: "1",
    },
    {
      title: "Engagement",
      value: `${summary.avgWorkoutsPerDay || 0}/day`,
      icon: Target,
      index: 3,
      trend: "up",
      change: "2%",
    },
    {
      title: "Avg Duration",
      value: `${summary.avgDurationPerCheckin || 0} min`,
      icon: Award,
      index: 4,
      trend: "down",
      change: "3%",
    },
  ];

  return (
    <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <DashboardHeader
        icon={Zap}
        category="Analytics & Insights"
        title={
          <>
            Performance <span className="text-primary">Insights</span>
          </>
        }
        description="Visualize your journey, track trends, and unlock your full potential by monitoring your weekly and monthly activity."
        rightContent={
          <div className="flex bg-secondary/20 p-1 rounded-xl border border-border/50 backdrop-blur-md">
            <button
              onClick={() => setPeriod("weekly")}
              className={cn(
                "px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                period === "weekly"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Weekly
            </button>
            <button
              onClick={() => setPeriod("monthly")}
              className={cn(
                "px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                period === "monthly"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              Monthly
            </button>
          </div>
        }
      />

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {isLoading
          ? Array.from({ length: 5 }).map((_, i) => (
              <StatsCard key={i} loading={true} index={i} />
            ))
          : stats.map((stat, idx) => (
              <StatsCard
                key={idx}
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                index={stat.index}
                trend={stat.trend}
                change={stat.change}
              />
            ))}
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-border/50 bg-card/40 backdrop-blur-xl rounded-2xl overflow-hidden shadow-sm">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold tracking-tight">
                  Calorie Burning <span className="text-primary">Trend</span>
                </CardTitle>
                <p className="text-xs text-muted-foreground font-medium mt-1">
                  Daily energy expenditure over this period
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 rounded-full border border-primary/10">
                <TrendingUp className="w-3.5 h-3.5 text-primary" />
                <span className="text-[10px] font-bold text-primary tracking-tight">
                  +12% vs Prev
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            {isLoading ? (
              <div className="h-75 w-full bg-secondary/20 animate-pulse rounded-xl" />
            ) : (
              <PerformanceChart
                data={performanceData?.dailyData}
                dataKey="totalCalories"
                color="hsl(var(--primary))"
              />
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/40 backdrop-blur-xl rounded-2xl overflow-hidden shadow-sm flex flex-col">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-xl font-bold tracking-tight">
              Exercise <span className="text-primary">Mix</span>
            </CardTitle>
            <p className="text-xs text-muted-foreground font-medium mt-1">
              Distribution of your top activities
            </p>
          </CardHeader>
          <CardContent className="p-8 flex-1 flex flex-col justify-center pt-0">
            {isExerciseLoading ? (
              <div className="h-64 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border-8 border-secondary border-t-primary animate-spin" />
              </div>
            ) : (
              <ExercisePieChart data={exerciseData} />
            )}
          </CardContent>
        </Card>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-border/50 bg-card/40 backdrop-blur-xl rounded-2xl overflow-hidden shadow-sm">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-xl font-bold tracking-tight">
              Workout <span className="text-primary">Intensity</span>
            </CardTitle>
            <p className="text-xs text-muted-foreground font-medium mt-1">
              Duration patterns per check-in
            </p>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            {isLoading ? (
              <div className="h-62.5 w-full bg-secondary/20 animate-pulse rounded-xl" />
            ) : (
              <PerformanceChart
                data={performanceData?.dailyData}
                type="bar"
                dataKey="totalDuration"
                color="#8B5CF6"
              />
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/40 backdrop-blur-xl rounded-2xl overflow-hidden shadow-sm">
          <CardHeader className="p-8 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold tracking-tight">
                Top <span className="text-primary">Performers</span>
              </CardTitle>
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Award className="w-5 h-5 text-yellow-500" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isExerciseLoading ? (
              <div className="space-y-2 p-8">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-12 w-full bg-secondary/20 animate-pulse rounded-lg"
                  />
                ))}
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {exerciseData?.slice(0, 5).map((ex, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-6 hover:bg-secondary/10 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center text-xs font-bold text-foreground border border-border/50 shadow-xs">
                        #{idx + 1}
                      </div>
                      <div>
                        <p className="text-sm font-bold tracking-tight">
                          {ex.name}
                        </p>
                        <p className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                          Avg: {ex.avgSets} sets • {ex.avgReps} reps
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">
                        {ex.count} Sessions
                      </p>
                      <p className="text-[10px] font-bold text-muted-foreground">
                        {ex.totalCalories} kcal
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
