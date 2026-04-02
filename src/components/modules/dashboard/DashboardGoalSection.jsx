"use client";

import { useRouter } from "next/navigation";
import GoalCTASection from "@/components/modules/dashboard/GoalCTASection";
import ActiveGoalCard from "@/components/modules/dashboard/ActiveGoalCard";
import AIFitnessCoachCard from "@/components/modules/dashboard/AIFitnessCoachCard";
import { useUser } from "@/hooks/useAuth";

export default function DashboardGoalSection() {
  const router = useRouter();
  const { data: user } = useUser();

  return (
    <div className="space-y-6">
      <AIFitnessCoachCard user={user} />
      
      {/* Show CTA if no goal, or Active Goal card if goal exists */}
      {user?.fitnessGoal ? (
        <ActiveGoalCard onLogWeightClick={() => router.push("/dashboard/goals")} />
      ) : (
        <GoalCTASection onOpenModal={() => router.push("/dashboard/goals")} />
      )}
    </div>
  );
}
