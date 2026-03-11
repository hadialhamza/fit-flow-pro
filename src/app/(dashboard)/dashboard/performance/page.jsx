"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Calendar, Flame, Dumbbell, Clock, Award, Zap } from "lucide-react";
import {
  getWeeklyReport,
  getMonthlyReport,
  getExerciseBreakdown,
} from "@/api/performance.api";
import Loader from "@/components/ui/Loader";
import PerformanceChart from "@/components/modules/performance/PerformanceChart";
import ExerciseBreakdownChart from "@/components/modules/performance/ExerciseBreakdownChart";
import StatCard from "@/components/modules/performance/StatCard";

export default function PerformanceReportPage() {
  const [period, setPeriod] = useState("weekly");

  // Fetch performance data based on selected period
  const { data: reportData, isLoading: reportLoading } = useQuery({
    queryKey: ["performance", period],
    queryFn: period === "weekly" ? getWeeklyReport : getMonthlyReport,
  });

  // Fetch exercise breakdown
  const { data: exerciseData, isLoading: exerciseLoading } = useQuery({
    queryKey: ["exercise-breakdown", period],
    queryFn: () => getExerciseBreakdown(period),
  });

  const isLoading = reportLoading || exerciseLoading;

  if (isLoading) {
    return <Loader fullScreen={false} />;
  }

  const summary = reportData?.data?.summary || {};
  const chartData = reportData?.data?.dailyData || [];
  const exercises = exerciseData?.data?.exercises || [];

  // Calculate insights
  const avgCaloriesPerWorkout = summary.totalWorkouts > 0 
    ? Math.round(summary.totalCalories / summary.totalWorkouts)
    : 0;
  
  const avgDurationPerWorkout = summary.totalWorkouts > 0
    ? Math.round(summary.totalDuration / summary.totalWorkouts / 60)
    : 0;

  const consistencyRate = period === "weekly"
    ? Math.round((summary.activeDays / 7) * 100)
    : Math.round((summary.activeDays / 30) * 100);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-primary" />
            Performance Report
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your workout progress and achievements
          </p>
        </div>

        {/* Period Toggle */}
        <div className="flex items-center gap-2 bg-secondary rounded-xl p-1 border border-border shadow-sm">
          <button
            onClick={() => setPeriod("weekly")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              period === "weekly"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "text-muted-foreground hover:text-foreground hover:bg-background"
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setPeriod("monthly")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              period === "monthly"
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "text-muted-foreground hover:text-foreground hover:bg-background"
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Dumbbell}
          label="Total Workouts"
          value={summary.totalWorkouts || 0}
          color="primary"
        />
        <StatCard
          icon={Flame}
          label="Calories Burned"
          value={summary.totalCalories || 0}
          suffix=" kcal"
          color="accent"
        />
        <StatCard
          icon={Clock}
          label="Total Duration"
          value={Math.round((summary.totalDuration || 0) / 60)}
          suffix=" min"
          color="secondary"
        />
        <StatCard
          icon={Calendar}
          label="Active Days"
          value={summary.activeDays || 0}
          suffix={` / ${period === "weekly" ? "7" : "30"}`}
          color="primary"
        />
      </div>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Avg Per Workout
              </p>
              <p className="text-2xl font-heading font-bold text-foreground">
                {avgCaloriesPerWorkout} <span className="text-sm text-muted-foreground">kcal</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-xl p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/20">
              <Clock className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Avg Duration
              </p>
              <p className="text-2xl font-heading font-bold text-foreground">
                {avgDurationPerWorkout} <span className="text-sm text-muted-foreground">min</span>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-secondary/50 to-secondary/20 border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Consistency
              </p>
              <p className="text-2xl font-heading font-bold text-foreground">
                {consistencyRate}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <PerformanceChart data={chartData} period={period} />

      {/* Exercise Breakdown */}
      <ExerciseBreakdownChart exercises={exercises} period={period} />
    </div>
  );
}
