"use client";

import React from "react";
import { Trophy, Info } from "lucide-react";
import StreakCard from "@/components/modules/gamification/StreakCard";
import BadgeGrid from "@/components/modules/gamification/BadgeGrid";
import { useGamification } from "@/hooks/useGamification";

import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";

export default function AchievementsPage() {
  const { useUserProgress } = useGamification();
  const { data, isLoading } = useUserProgress();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-7xl mx-auto">
      {/* Header Section */}
      <DashboardHeader
        icon={Trophy}
        category="Instant Rewards"
        title={
          <>
            Your <span className="text-primary">Achievements</span>
          </>
        }
        description="Track your dedication and consistency. Earn points, level up, build your daily streak, and unlock special badges as you reach your fitness goals."
      />


      {/* Overview Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
        {/* Streak and Points summary taking 1 column out of 4 on very large screens but spanning fully on smaller */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <StreakCard data={data} isLoading={isLoading} />
        </div>

        {/* Badges Grid taking remaining space */}
        <div className="lg:col-span-3 h-full">
          <BadgeGrid data={data} isLoading={isLoading} />
        </div>
      </div>

      <div className="rounded-2xl bg-secondary/5 border border-border/50 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="p-3 bg-secondary/10 rounded-xl shrink-0">
          <Info className="w-6 h-6 text-secondary" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-foreground text-sm flex items-center gap-2">
            How Points Work
          </h4>
          <p className="text-xs font-medium text-muted-foreground tracking-wide flex flex-wrap gap-4 items-center">
            <span className="bg-background px-2 py-1 rounded-md border text-foreground">
              🍱 Meal Log: <strong>+10 pts</strong>
            </span>
            <span className="bg-background px-2 py-1 rounded-md border text-foreground">
              🏋️ Workout Log: <strong>+20 pts</strong>
            </span>
            <span className="bg-background px-2 py-1 rounded-md border text-foreground">
              💧/💤 Lifestyle Log: <strong>+15 pts</strong>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
