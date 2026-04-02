"use client";

import { useState } from "react";
import { Dumbbell, CalendarDays, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import WorkoutLoggerModal from "@/components/modules/dashboard/WorkoutLoggerModal";
import DashboardHeader, { HeaderDate } from "@/components/modules/dashboard/DashboardHeader";
import RecentActivity from "@/components/modules/dashboard/RecentActivity";
import AIWorkoutPlanCard from "@/components/modules/dashboard/AIWorkoutPlanCard";


export default function WorkoutsPage() {
  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 pb-8">
      {/* Header Section */}
      <DashboardHeader
        icon={Dumbbell}
        category="Workouts Hub"
        title={
          <>
            Track Your <span className="text-primary">Progress</span>
          </>
        }
        description="Stay on top of your regimen. Log your lifts, sets, and cardio to make sure every drop of sweat counts towards your goal."
        rightContent={
          <div className="flex items-center gap-3">
            <HeaderDate date={today} />
            <Button
              onClick={() => setIsWorkoutModalOpen(true)}
              icon={<Plus className="w-4 h-4" />}
            >
              Log Workout
            </Button>
          </div>
        }
      />


      <WorkoutLoggerModal
        isOpen={isWorkoutModalOpen}
        onClose={() => setIsWorkoutModalOpen(false)}
      />

      {/* Main Content Area */}
      <div className="grid grid-cols-1 gap-6 items-start">
        <div className="w-full">
          <AIWorkoutPlanCard />
        </div>
        {/* We can use the fully featured RecentActivity component here as the main history log */}
        <div className="w-full">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
