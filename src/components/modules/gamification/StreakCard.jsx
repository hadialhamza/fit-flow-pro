"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Flame, Trophy, Star } from "lucide-react";
import Loader from "@/components/ui/Loader";

export default function StreakCard({ data, isLoading }) {
  if (isLoading) {
    return (
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-lg h-48 flex items-center justify-center">
        <Loader fullScreen={false} />
      </Card>
    );
  }

  const {
    streak = 0,
    points = 0,
    level = 1,
    pointsToNextLevel = 100,
  } = data || {};

  const progressPercentage = ((100 - pointsToNextLevel) / 100) * 100;

  return (
    <Card className="overflow-hidden border-border/50 bg-card/40 backdrop-blur-xl shadow-lg relative group h-full">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-orange-500/20 transition-all duration-700" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl -ml-10 -mb-10 group-hover:bg-yellow-500/20 transition-all duration-700" />

      <CardContent className="p-6 relative z-10 space-y-8 h-full flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Current Streak
            </h3>
            <div className="flex items-baseline gap-2 text-foreground">
              <span className="text-5xl font-black tracking-tighter">
                {streak}
              </span>
              <span className="text-xl font-bold text-muted-foreground">
                Days
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <Flame className="w-8 h-8 text-orange-500 drop-shadow-md" />
            </div>
            {streak > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-5 w-5 bg-orange-500 border-2 border-background"></span>
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-secondary/20 rounded-xl p-4 border border-border/50 flex flex-col items-start gap-2">
            <div className="flex items-center gap-2 text-primary">
              <Trophy className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Level {level}</span>
            </div>
            <div className="w-full space-y-1.5">
              <div className="w-full h-2 rounded-full bg-secondary/40 overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-1000 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="text-[10px] font-semibold text-muted-foreground text-right w-full">
                {pointsToNextLevel} pts to level up
              </p>
            </div>
          </div>

          <div className="bg-secondary/20 rounded-xl p-4 border border-border/50 flex flex-col justify-center items-start gap-1">
            <div className="flex items-center gap-2 text-yellow-500">
              <Star className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Total Points</span>
            </div>
            <span className="text-2xl font-black text-foreground">
              {points.toLocaleString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
