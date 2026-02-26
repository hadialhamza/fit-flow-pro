"use client";

import { useState } from "react";
import { GoalCTASection } from "@/components/modules/dashboard/DashboardAnimatedSections";
import GoalSetupModal from "@/components/modules/dashboard/GoalSetupModal";
import ActiveGoalCard from "@/components/modules/dashboard/ActiveGoalCard";
import { useUser } from "@/hooks/useAuth";

export default function DashboardGoalSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: user } = useUser();

  return (
    <>
      {/* Show CTA if no goal, or Active Goal card if goal exists */}
      {user?.fitnessGoal ? (
        <ActiveGoalCard />
      ) : (
        <GoalCTASection onOpenModal={() => setIsModalOpen(true)} />
      )}

      {/* Goal Setup Modal */}
      <GoalSetupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
