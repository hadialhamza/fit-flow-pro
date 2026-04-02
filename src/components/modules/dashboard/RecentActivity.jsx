"use client";

import React from "react";
import { format, isToday, isYesterday } from "date-fns";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Loader from "@/components/ui/Loader";
import { Dumbbell, Clock, Flame, Activity, History } from "lucide-react";
import { useWorkoutHistory } from "@/hooks/useWorkout";

const formatWorkoutDate = (dateString) => {
  const date = new Date(dateString);
  if (isToday(date)) return `Today, ${format(date, "h:mm a")}`;
  if (isYesterday(date)) return `Yesterday, ${format(date, "h:mm a")}`;
  return format(date, "MMM d, h:mm a");
};

// Simple utility to guess an icon based on exercise name
const getWorkoutIcon = (name) => {
  const lower = name.toLowerCase();
  if (
    lower.includes("cardio") ||
    lower.includes("hiit") ||
    lower.includes("run")
  )
    return Flame;
  if (lower.includes("yoga") || lower.includes("stretch")) return Activity;
  return Dumbbell;
};

const RecentActivity = () => {
  const { data, isLoading, isError } = useWorkoutHistory();
  const workouts = data?.data || [];

  return (
    <Card animate={false} className="h-full flex flex-col">
      <CardHeader className="shrink-0 flex flex-row items-center justify-between pb-6">
        <CardTitle className="flex items-center gap-2 text-xl font-bold">
          <History className="h-5.5 w-5.5 text-primary" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl border border-border animate-pulse"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary" />
                  <div className="space-y-2">
                    <div className="h-4 w-32 bg-secondary rounded" />
                    <div className="h-3 w-20 bg-secondary rounded" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-4 w-12 bg-secondary rounded ml-auto" />
                  <div className="h-3 w-8 bg-secondary rounded ml-auto" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="text-center text-sm text-destructive py-8">
            Failed to load workouts.
          </div>
        ) : workouts.length === 0 ? (
          <div className="text-center text-sm text-muted-foreground py-8">
            No recent workouts logged yet.
            <br />
            Start tracking to see them here!
          </div>
        ) : (
          <div className="space-y-4 pr-1">
            {workouts.slice(0, 5).map((activity) => {
              const Icon = getWorkoutIcon(activity.exerciseName);
              return (
                <div
                  key={activity._id}
                  className="group flex items-center justify-between p-3 rounded-xl bg-background border border-border hover:bg-primary/5 hover:border-primary/30 transition-all cursor-default"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-primary/10 rounded-full text-primary group-hover:scale-105 transition-transform">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm capitalize group-hover:text-primary transition-colors">
                        {activity.exerciseName}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {formatWorkoutDate(activity.workoutDate)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-1 text-sm font-medium text-foreground">
                      <Flame className="h-3 w-3 text-orange-500" />
                      {activity.calories ? `${activity.calories} kcal` : "-"}
                    </div>
                    <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground mt-0.5">
                      <Clock className="h-3 w-3" />
                      {activity.duration} min
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentActivity;
