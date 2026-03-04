"use client";

import { useState } from "react";
import { useUser } from "@/hooks/useAuth";
import { Sparkles, CalendarDays, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import WorkoutLoggerModal from "./WorkoutLoggerModal";

export default function DashboardHeader() {
  const { data: user, isLoading } = useUser();
  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);

  const firstName = user?.name ? user.name.split(" ")[0] : "there";
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary/10 via-background to-secondary/30 border border-primary/20 shadow-sm p-6 animate-in fade-in slide-in-from-top-4 duration-500">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-primary/20 text-primary">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                Dashboard Overview
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight text-foreground">
              Welcome onboard,{" "}
              {isLoading ? (
                <span className="inline-block w-32 h-10 bg-secondary/50 rounded-lg align-bottom ml-1" />
              ) : (
                <span className="text-primary">{firstName}</span>
              )}
              !
            </h1>

            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl">
              Your fitness journey starts today. Track your progress, smash your
              goals, and become the best version of yourself.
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
    </>
  );
}
