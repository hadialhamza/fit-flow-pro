"use client";

import React, { useState } from "react";
import { useWeeklyReport, useMonthlyReport, useExerciseBreakdown } from "@/hooks/usePerformance";
import { PerformanceChart, ExercisePieChart } from "@/components/modules/dashboard/performance/PerformanceChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Loader2, TrendingUp, Calendar, Zap, Target, ArrowUpRight, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";

export default function PerformancePage() {
    const [period, setPeriod] = useState("weekly");
    const weeklyQuery = useWeeklyReport();
    const monthlyQuery = useMonthlyReport();
    const exerciseQuery = useExerciseBreakdown(period);

    const activeQuery = period === "weekly" ? weeklyQuery : monthlyQuery;
    const { data: performanceData, isLoading } = activeQuery;
    const { data: exerciseData, isLoading: isExerciseLoading } = exerciseQuery;

    if (isLoading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <p className="text-muted-foreground font-medium animate-pulse">Calculating your performance metrics...</p>
            </div>
        );
    }

    const summary = performanceData?.summary || {};

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <DashboardHeader
                icon={Zap}
                category="Analytics & Insights"
                title={
                    <>
                        Performance <span className="text-primary italic">Insights</span>
                    </>
                }
                description="Visualize your journey, track trends, and unlock your full potential by monitoring your weekly and monthly activity."
                rightContent={
                    <div className="flex bg-muted/30 p-1.5 rounded-2xl border border-border/50 backdrop-blur-xl">
                        <button
                            onClick={() => setPeriod("weekly")}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                                period === "weekly" 
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Weekly
                        </button>
                        <button
                            onClick={() => setPeriod("monthly")}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                                period === "monthly" 
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Monthly
                        </button>
                    </div>
                }
            />


            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Check-ins", value: summary.totalWorkouts, icon: Zap, color: "text-blue-500", bg: "bg-blue-500/10" },
                    { label: "Calories Burned", value: summary.totalCalories, unit: "kcal", icon: TrendingUp, color: "text-orange-500", bg: "bg-orange-500/10" },
                    { label: "Active Days", value: summary.activeDays, icon: Calendar, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                    { label: "Engagement", value: `${summary.avgWorkoutsPerDay}/day`, icon: Target, color: "text-purple-500", bg: "bg-purple-500/10" },
                ].map((stat, idx) => (
                    <Card key={idx} className="border-border/50 bg-card/30 backdrop-blur-md overflow-hidden relative group hover:border-primary/40 transition-all duration-300 rounded-3xl">
                        <CardContent className="p-6">
                            <div className={cn("inline-flex p-3 rounded-2xl mb-4 transition-transform group-hover:scale-110", stat.bg, stat.color)}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                                <div className="flex items-baseline gap-1">
                                    <h3 className="text-2xl font-black">{stat.value}</h3>
                                    {stat.unit && <span className="text-xs font-bold text-muted-foreground">{stat.unit}</span>}
                                </div>
                            </div>
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowUpRight className="w-4 h-4 text-primary" />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Main Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-border/50 bg-card/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-8 pb-0">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-2xl font-black tracking-tight">Calorie Burning <span className="text-primary italic">Trend</span></CardTitle>
                                <p className="text-xs text-muted-foreground font-medium mt-1">Daily energy expenditure over this period</p>
                            </div>
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 rounded-full border border-primary/10">
                                <TrendingUp className="w-3.5 h-3.5 text-primary" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-primary">+12% vs Prev</span>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8">
                        <PerformanceChart 
                            data={performanceData?.dailyData} 
                            dataKey="totalCalories" 
                            color="#3B82F6"
                        />
                    </CardContent>
                </Card>

                <Card className="border-border/50 bg-card/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden flex flex-col">
                    <CardHeader className="p-8 pb-0">
                        <CardTitle className="text-2xl font-black tracking-tight">Exercise <span className="text-primary italic">Mix</span></CardTitle>
                        <p className="text-xs text-muted-foreground font-medium mt-1">Distribution of your top activities</p>
                    </CardHeader>
                    <CardContent className="p-8 flex-1 flex flex-col justify-center">
                        {isExerciseLoading ? (
                            <div className="h-64 flex items-center justify-center">
                                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                            </div>
                        ) : (
                            <ExercisePieChart data={exerciseData} />
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Detailed Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <Card className="border-border/50 bg-card/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-8 pb-0">
                        <CardTitle className="text-2xl font-black tracking-tight">Workout <span className="text-primary italic">Intensity</span></CardTitle>
                        <p className="text-xs text-muted-foreground font-medium mt-1">Duration patterns per check-in</p>
                    </CardHeader>
                    <CardContent className="p-8">
                        <PerformanceChart 
                            data={performanceData?.dailyData} 
                            type="bar"
                            dataKey="totalDuration" 
                            color="#8B5CF6"
                        />
                    </CardContent>
                </Card>

                <Card className="border-border/50 bg-card/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                    <CardHeader className="p-8">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-2xl font-black tracking-tight">Top <span className="text-primary italic">Performers</span></CardTitle>
                            <Award className="w-6 h-6 text-yellow-500" />
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y divide-border/50">
                            {exerciseData?.slice(0, 5).map((ex, idx) => (
                                <div key={idx} className="flex items-center justify-between p-6 hover:bg-muted/30 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-2xl bg-secondary/50 flex items-center justify-center text-sm font-black text-secondary-foreground border border-border/50">
                                            #{idx + 1}
                                        </div>
                                        <div>
                                            <p className="text-sm font-black tracking-tight">{ex.name}</p>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                                Avg: {ex.avgSets} sets • {ex.avgReps} reps
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-black text-primary">{ex.count} Sessions</p>
                                        <p className="text-[10px] font-bold text-muted-foreground">{ex.totalCalories} kcal</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
