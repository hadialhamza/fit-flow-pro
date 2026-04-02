"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useAuth";
import DashboardStatsGrid from "@/components/modules/dashboard/DashboardStatsGrid";
import DashboardMainGrid from "@/components/modules/dashboard/DashboardMainGrid";
import DashboardHeader, { BmiGauge, HeaderDate } from "@/components/modules/dashboard/DashboardHeader";
import { Sparkles } from "lucide-react";
import DashboardGoalSection from "@/components/modules/dashboard/DashboardGoalSection";
import DashboardChallenges from "@/components/modules/dashboard/DashboardChallenges";
import Loader from "@/components/ui/Loader";

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const { data: user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!isLoading && user) {
      if (user.role === "admin") {
        router.replace("/dashboard/admin");
      } else if (user.role === "trainer") {
        router.replace("/dashboard/trainer");
      }
    }
  }, [user, isLoading, router]);

  // Always show Loader during SSR & hydration to prevent mismatch
  if (!mounted || isLoading) {
    return <Loader fullScreen={true} />;
  }

  // If role is user (or during the split second before redirect), show the user dashboard
  if (user?.role !== "user" && user?.role !== undefined) {
    return <Loader fullScreen={true} />; // Stay on loader for trainers/admins till they jump
  }

  const firstName = user?.name ? user.name.split(" ")[0] : "there";
  const bmi = user?.calculatedMetrics?.bmi || 0;
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-8 pb-8">
      {/* Header Section */}
      <DashboardHeader
        icon={Sparkles}
        category="Dashboard Overview"
        title={
          <>
            Welcome onboard, <span className="text-primary">{firstName}</span>!
          </>
        }
        description="Your fitness journey starts today. Track your progress, smash your goals, and become the best version of yourself."
        rightContent={
          <>
            {bmi > 0 && (
              <div className="p-4 bg-background rounded-xl border border-border shadow-sm">
                <BmiGauge bmi={bmi} />
              </div>
            )}
            <HeaderDate date={today} />
          </>
        }
      />

      {/* Stats Grid */}

      <DashboardStatsGrid />

      {/* Goal CTA (no goal) or Active Goal Card (goal exists) */}
      <DashboardGoalSection />

      {/* Recommended Challenges */}
      <DashboardChallenges />

      {/* Chart + Recent Activity */}
      <DashboardMainGrid />
    </div>
  );
}
