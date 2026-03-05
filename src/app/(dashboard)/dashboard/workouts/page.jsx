"use client";

import { useState } from "react";
import { Dumbbell, CalendarDays, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import WorkoutLoggerModal from "@/components/modules/dashboard/WorkoutLoggerModal";
import RecentActivity from "@/components/modules/dashboard/RecentActivity";

export default function WorkoutsPage() {
  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary/10 via-background to-secondary/30 border border-primary/20 shadow-sm p-6">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-primary/20 text-primary">
                <Dumbbell className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                Workouts Hub
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight text-foreground">
              Track Your <span className="text-primary">Progress</span>
            </h1>

            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl">
              Stay on top of your regimen. Log your lifts, sets, and cardio to
              make sure every drop of sweat counts towards your goal.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-background rounded-xl border border-border shadow-sm">
              <CalendarDays className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {today}
              </span>
            </div>

            <Button
              onClick={() => setIsWorkoutModalOpen(true)}
              icon={<Plus className="w-4 h-4" />}
            >
              Log Workout
            </Button>
          </div>
        </div>
      </div>

      <WorkoutLoggerModal
        isOpen={isWorkoutModalOpen}
        onClose={() => setIsWorkoutModalOpen(false)}
      />

      {/* Main Content Area */}
      <div className="grid grid-cols-1 gap-6 items-start">
        {/* We can use the fully featured RecentActivity component here as the main history log */}
        <div className="w-full">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
