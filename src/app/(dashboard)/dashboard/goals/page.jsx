"use client";

import { useState } from "react";
import { Target, Lightbulb } from "lucide-react";
import GoalCTASection from "@/components/modules/dashboard/GoalCTASection";
import GoalSetupModal from "@/components/modules/dashboard/GoalSetupModal";
import ActiveGoalCard from "@/components/modules/dashboard/ActiveGoalCard";
import { useUser } from "@/hooks/useAuth";
import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";
import AIFitnessCoachCard from "@/components/modules/dashboard/AIFitnessCoachCard";

export default function GoalsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: user } = useUser();

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Header Section */}
      <DashboardHeader
        icon={Target}
        category="Goals Command Center"
        title={
          <>
            Define Your <span className="text-primary">Destination</span>
          </>
        }
        description="Setting a concrete goal is the first step to success. Review your progress or pivot to a new objective here."
      />

      {/* AI Fitness Coach Card */}
      <div className="w-full">
        <AIFitnessCoachCard user={user} />
      </div>

      {/* Main Goal Management Area */}
      <div className="w-full">
        {user?.fitnessGoal ? (
          <div className="space-y-4">
            <ActiveGoalCard />
            <div className="flex items-center justify-center bg-secondary/5 rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">
              <div className="max-w-md space-y-3">
                <Lightbulb className="w-8 h-8 mx-auto text-primary/50" />
                <p className="text-sm">
                  You are currently pursuing an active goal. Tracking
                  consistency is key! Remember, you can adjust your timeline or
                  weight expectations at any point by setting a new goal.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="text-primary hover:underline font-semibold text-sm transition-all"
                  >
                    Update or change goal
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <GoalCTASection onOpenModal={() => setIsModalOpen(true)} />
          </div>
        )}

        {/* Goal Setup Modal instance for this page */}
        <GoalSetupModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </div>
  );
}
