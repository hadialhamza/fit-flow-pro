"use client";

import { useState } from "react";
import { Target, Lightbulb, Map } from "lucide-react";
import { GoalCTASection } from "@/components/modules/dashboard/DashboardAnimatedSections";
import GoalSetupModal from "@/components/modules/dashboard/GoalSetupModal";
import ActiveGoalCard from "@/components/modules/dashboard/ActiveGoalCard";
import { useUser } from "@/hooks/useAuth";

export default function GoalsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: user } = useUser();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary/10 via-background to-secondary/30 border border-primary/20 shadow-sm p-6">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-primary/20 text-primary">
                <Target className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                Goals Command Center
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight text-foreground">
              Define Your <span className="text-primary">Destination</span>
            </h1>

            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl">
              Setting a concrete goal is the first step to success. Review your
              progress or pivot to a new objective here.
            </p>
          </div>
        </div>
      </div>

      {/* Main Goal Management Area */}
      <div className="mx-auto w-full max-w-4xl pt-4">
        {user?.fitnessGoal ? (
          <div className="space-y-6">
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
          <div className="space-y-6">
            {/* CTA Section centered and larger */}
            <div className="text-center pb-4">
              <Map className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-30" />
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-primary to-purple-500">
                No Journey Selected Yet
              </h2>
              <p className="text-muted-foreground mt-2 max-w-lg mx-auto">
                It looks like you haven&apos;t decided what you&apos;re working towards.
                Let&apos;s fix that!
              </p>
            </div>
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
