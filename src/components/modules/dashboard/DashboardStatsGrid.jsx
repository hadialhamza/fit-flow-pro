"use client";

import StatsCard from "@/components/modules/dashboard/StatsCard";
import { useUser } from "@/hooks/useAuth";
import { useDashboardSummary } from "@/hooks/useDashboard";
import { Utensils, Droplet, Moon, Flame } from "lucide-react";
import BodyMetricsCard from "@/components/modules/dashboard/stats/BodyMetricsCard";

export default function DashboardStatsGrid() {
  const { data: user, isLoading: isUserLoading } = useUser();
  const { data: summary, isLoading: isSummaryLoading } = useDashboardSummary();

  const isLoading = isUserLoading || isSummaryLoading;

  if (isLoading || !user) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {[1, 2, 3, 4, 5].map((_, i) => (
          <StatsCard key={i} loading={true} index={i} />
        ))}
      </div>
    );
  }

  // --- Safe Data Extraction ---
  const caloriesConsumed = summary?.nutrition?.consumed?.calories || 0;
  const caloriesTarget = summary?.nutrition?.target?.calories || 2000;
  const waterIntake = summary?.lifestyle?.waterIntake || 0;
  const sleepHours = summary?.lifestyle?.sleep?.hours || 0;
  const streak = summary?.gamification?.streak || 0;

  const { calculatedMetrics, height, weight } = user;
  const bmr = calculatedMetrics?.bmr || 0;
  const tdee = calculatedMetrics?.tdee || 0;

  // Ideal weight range from height
  const hm = (height || 170) / 100;
  const idealMin = Math.round(18.5 * hm * hm);
  const idealMax = Math.round(24.9 * hm * hm);

  // Progress calculations for mini-bars
  const caloriesProgress = caloriesTarget > 0 ? (caloriesConsumed / caloriesTarget) * 100 : 0;
  const waterGoal = 8;
  const waterProgress = (waterIntake / waterGoal) * 100;
  const sleepGoal = 8;
  const sleepProgress = (sleepHours / sleepGoal) * 100;
  const streakGoal = 30;
  const streakProgress = (streak / streakGoal) * 100;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-150">
      <StatsCard
        title="Calories (Today)"
        value={`${caloriesConsumed} / ${caloriesTarget}`}
        icon={Utensils}
        index={0}
        progress={caloriesProgress}
        progressLabel={`${Math.round(caloriesProgress)}% of daily goal`}
      />
      <StatsCard
        title="Water Intake"
        value={`${waterIntake} Glasses`}
        icon={Droplet}
        index={1}
        progress={waterProgress}
        progressLabel={`${waterIntake} / ${waterGoal} glasses`}
      />
      <StatsCard
        title="Sleep Log"
        value={`${sleepHours} hrs`}
        icon={Moon}
        index={2}
        progress={sleepProgress}
        progressLabel={`${sleepHours} / ${sleepGoal} hrs target`}
      />
      <StatsCard
        title="Current Streak"
        value={`${streak} Days`}
        icon={Flame}
        index={3}
        progress={streakProgress}
        progressLabel={`${streak} / ${streakGoal} day goal`}
      />
      <BodyMetricsCard
        bmr={bmr}
        tdee={tdee}
        idealWeightMin={idealMin}
        idealWeightMax={idealMax}
        currentWeight={weight}
      />
    </div>
  );
}
