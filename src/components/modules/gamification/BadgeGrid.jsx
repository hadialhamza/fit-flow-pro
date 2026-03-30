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
} from "lucide-react";
import Loader from "@/components/ui/Loader";

// Map string icon names from backend to respective Lucide components
const IconMap = {
  Dumbbell,
  UtensilsCrossed,
  Droplets,
  Moon,
  Flame,
  Trophy,
};

export default function BadgeGrid({ data, isLoading }) {
  if (isLoading) {
    return (
      <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-lg h-64 flex items-center justify-center">
        <Loader fullScreen={false} />
      </Card>
    );
  }

  const badges = data?.badges || [];

  return (
    <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-lg h-full">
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

            return (
              <div
                key={badge.name}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                  badge.isUnlocked
                    ? "bg-secondary/10 border-primary/30 hover:bg-secondary/20 hover:border-primary/50 shadow-sm"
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
                  <div className="absolute inset-0 bg-primary/5 blur-xl group-hover:bg-primary/10 transition-colors" />
                )}

                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center mb-3 relative z-10 transition-transform duration-300 group-hover:scale-110 shadow-inner ${
                    badge.isUnlocked
                      ? "bg-linear-to-br from-primary/20 to-secondary/30 text-primary border border-primary/20"
                      : "bg-secondary/40 text-muted-foreground border border-border"
                  }`}
                >
                  <Icon
                    className={`w-7 h-7 ${badge.isUnlocked ? "drop-shadow-sm" : ""}`}
                  />
                </div>

                <h4
                  className={`text-sm font-bold text-center mb-1 relative z-10 ${badge.isUnlocked ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {badge.name}
                </h4>

                <p className="text-[10px] text-center text-muted-foreground font-medium leading-tight relative z-10">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
