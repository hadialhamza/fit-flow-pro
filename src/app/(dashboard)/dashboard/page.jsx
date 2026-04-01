"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useAuth";
import {
  DashboardStatsGrid,
  DashboardMainGrid,
} from "@/components/modules/dashboard/DashboardAnimatedSections";
import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";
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
    return <Loader fullScreen={false} />;
  }

  // If role is user (or during the split second before redirect), show the user dashboard
  if (user?.role !== "user" && user?.role !== undefined) {
    return <Loader fullScreen={false} />; // Stay on loader for trainers/admins till they jump
  }

  return (
    <div className="space-y-8 pb-8">
      {/* Header Section */}
      <DashboardHeader />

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
