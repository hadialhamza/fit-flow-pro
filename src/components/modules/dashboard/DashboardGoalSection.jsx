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
    <>
      {/* Show CTA if no goal, or Active Goal card if goal exists */}
      {user?.fitnessGoal ? (
        <div className="space-y-6">
          <AIFitnessCoachCard user={user} />
          <ActiveGoalCard onLogWeightClick={() => router.push("/dashboard/goals")} />
        </div>
      ) : (
        <GoalCTASection onOpenModal={() => router.push("/dashboard/goals")} />
      )}
    </>
  );
}
