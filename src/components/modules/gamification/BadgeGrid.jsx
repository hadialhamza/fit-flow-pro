"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import {
  Dumbbell,
  UtensilsCrossed,
  Droplets,
  Moon,
  Flame,
  Trophy,
  Lock,
  Utensils,
  Droplet,
} from "lucide-react";
// Map string icon names from backend to respective Lucide components
const IconMap = {
  Dumbbell: Dumbbell,
  Utensils: Utensils,
  meals: Utensils,
  workouts: Dumbbell,
  lifestyle: Droplet,
  streak: Flame,
  Droplets: Droplet,
  Droplet: Droplet,
  Moon: Moon,
  Flame: Flame,
  Trophy: Trophy,
};

const TIER_COLORS = {
  bronze: "text-amber-600 border-amber-600/30 bg-amber-600/5",
  silver: "text-slate-400 border-slate-400/30 bg-slate-400/5",
  gold: "text-yellow-500 border-yellow-500/30 bg-yellow-500/5",
  platinum: "text-purple-400 border-purple-400/30 bg-purple-400/5",
};

const TIER_GLOW = {
  bronze: "bg-amber-600/10",
  silver: "bg-slate-400/10",
  gold: "bg-yellow-500/10",
  platinum: "bg-purple-400/10",
};

export default function BadgeGrid({ data, isLoading }) {
  if (isLoading) {
    return (
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm h-full animate-pulse">
        <CardHeader className="pb-2">
          <div className="h-7 w-40 bg-secondary/50 rounded-lg mb-2" />
          <div className="h-4 w-3/4 bg-secondary/30 rounded-md" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-center p-4 rounded-2xl border border-border/50 bg-secondary/10"
              >
                <div className="w-14 h-14 rounded-full bg-secondary/50 mb-3" />
                <div className="h-4 w-20 bg-secondary/50 rounded-md mb-2" />
                <div className="h-3 w-16 bg-secondary/30 rounded-md" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const badges = data?.badges || [];

  return (
    <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-sm h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          Your Badges
        </CardTitle>
        <span className="text-sm font-medium text-muted-foreground">
          Complete daily targets and streaks to unlock special achievements.
        </span>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {badges.map((badge) => {
            const Icon = IconMap[badge.icon] || Trophy;
            const tierColor = TIER_COLORS[badge.tier || "bronze"];
            const tierGlow = TIER_GLOW[badge.tier || "bronze"];

            return (
              <div
                key={badge._id || badge.name}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                  badge.isUnlocked
                    ? `bg-secondary/10 border-primary/30 hover:bg-secondary/20 hover:border-primary/50 shadow-sm`
                    : "bg-background border-border/50 opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
                }`}
              >
                {!badge.isUnlocked && (
                  <div className="absolute top-2 right-2 text-muted-foreground p-1 rounded-full bg-secondary/30">
                    <Lock className="w-3 h-3" />
                  </div>
                )}

                {/* Visual Glow Effect for unlocked */}
                {badge.isUnlocked && (
                  <div className={`absolute inset-0 ${tierGlow} blur-xl group-hover:opacity-80 transition-opacity`} />
                )}

                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 relative z-10 transition-transform duration-300 group-hover:scale-110 shadow-inner ${
                    badge.isUnlocked
                      ? `${tierColor} border`
                      : "bg-secondary/40 text-muted-foreground border border-border"
                  }`}
                >
                  <Icon
                    className={`w-7 h-7 ${badge.isUnlocked ? "drop-shadow-sm" : ""}`}
                  />
                </div>

                <div className="text-center relative z-10">
                  <h4
                    className={`text-sm font-bold truncate px-1 ${badge.isUnlocked ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    {badge.name}
                  </h4>

                  <p className="text-[10px] text-muted-foreground font-medium leading-tight mt-0.5">
                    {badge.description || "Unlock this achievement"}
                  </p>

                  {badge.tier && (
                    <span className={`text-[8px] uppercase tracking-tighter font-black mt-1 inline-block px-1.5 py-0.5 rounded-full border ${tierColor ? tierColor : ""}`}>
                      {badge.tier}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
