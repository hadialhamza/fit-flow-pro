"use client";

import React from "react";
import { Trophy, Info } from "lucide-react";
import StreakCard from "@/components/modules/gamification/StreakCard";
import BadgeGrid from "@/components/modules/gamification/BadgeGrid";
import { useGamification } from "@/hooks/useGamification";

export default function AchievementsPage() {
  const { useUserProgress } = useGamification();
  const { data, isLoading } = useUserProgress();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary/10 via-background to-secondary/30 border border-primary/20 shadow-sm p-6 lg:p-10">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-primary/20 text-primary">
                <Trophy className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                Instant Rewards
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight text-foreground">
              Your <span className="text-primary">Achievements</span>
            </h1>
            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-2xl">
              Track your dedication and consistency. Earn points, level up,
              build your daily streak, and unlock special badges as you reach
              your fitness goals.
            </p>
          </div>
        </div>
      </div>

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
