"use client";

import { useRouter } from "next/navigation";
import { GoalCTASection } from "@/components/modules/dashboard/DashboardAnimatedSections";
import ActiveGoalCard from "@/components/modules/dashboard/ActiveGoalCard";
import { useUser } from "@/hooks/useAuth";

export default function DashboardGoalSection() {
  const router = useRouter();
  const { data: user } = useUser();

  return (
    <>
      {/* Show CTA if no goal, or Active Goal card if goal exists */}
      {user?.fitnessGoal ? (
        <ActiveGoalCard onLogWeightClick={() => router.push("/dashboard/goals")} />
      ) : (
        <GoalCTASection onOpenModal={() => router.push("/dashboard/goals")} />
      )}
    </>
  );
}
