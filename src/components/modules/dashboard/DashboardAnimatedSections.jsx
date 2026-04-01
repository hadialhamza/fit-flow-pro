"use client";

import StatsCard from "@/components/modules/dashboard/StatsCard";
import RecentActivity from "@/components/modules/dashboard/RecentActivity";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { BarChart3, Sparkles, ChevronRight } from "lucide-react";
import { useUser } from "@/hooks/useAuth";
import WeeklyActivityChart from "@/components/modules/dashboard/WeeklyActivityChart";

import { useDashboardSummary } from "@/hooks/useDashboard";
import { Utensils, Droplet, Moon, Flame } from "lucide-react";

import BodyMetricsCard from "@/components/modules/dashboard/stats/BodyMetricsCard";

export function DashboardStatsGrid() {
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


/* CTA Section — only shown when user has no fitness goal */
export function GoalCTASection({ onOpenModal }) {
  const { data: user } = useUser();
  if (!user || user.fitnessGoal) return null;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-300">
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-sm p-6 sm:p-8">
        {/* Background glow orbs */}
        <div className="absolute -top-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-purple-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Next Step
              </span>
            </div>
            <h2 className="text-xl font-bold text-foreground leading-snug">
              Now set your fitness goal
            </h2>
            <p className="text-sm text-muted-foreground max-w-sm">
              You&apos;ve seen your metrics. Define a real target — let the
              system calculate your daily calorie blueprint.
            </p>
          </div>

          <button
            onClick={onOpenModal}
            className="group relative flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer shrink-0"
          >
            {/* Animated glow ring */}
            <span className="absolute inset-0 rounded-xl bg-primary opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
            <Sparkles size={16} className="relative z-10" />
            <span className="relative z-10">Set Your Fitness Goal</span>
            <ChevronRight
              size={16}
              className="relative z-10 group-hover:translate-x-0.5 transition-transform"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

// Animated chart & activity section — isolated client component
export function DashboardMainGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-7">
      {/* Chart Section */}
      <div className="lg:col-span-4">
        <Card animate={false} className="h-full min-h-120">
          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <CardTitle className="flex items-center gap-2 text-xl font-bold">
              <BarChart3 className="h-5.5 w-5.5 text-primary" />
              Weekly Activity
            </CardTitle>
            <div className="flex items-center gap-2 text-[13px] font-medium text-muted-foreground bg-secondary/30 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Calories Burned
            </div>
          </CardHeader>
          <CardContent className="h-87.5 px-2 sm:px-4">
            <WeeklyActivityChart />
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="lg:col-span-3">
        <RecentActivity />
      </div>
    </div>
  );
}
