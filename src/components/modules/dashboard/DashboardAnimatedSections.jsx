"use client";

import StatsCard from "@/components/modules/dashboard/StatsCard";
import RecentActivity from "@/components/modules/dashboard/RecentActivity";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { BarChart3 } from "lucide-react";
import { useUser } from "@/hooks/useAuth";
import WeeklyActivityChart from "@/components/modules/dashboard/WeeklyActivityChart";

import BmiCard from "@/components/modules/dashboard/stats/BmiCard";
import BmrCard from "@/components/modules/dashboard/stats/BmrCard";
import TdeeCard from "@/components/modules/dashboard/stats/TdeeCard";
import IdealWeightCard from "@/components/modules/dashboard/stats/IdealWeightCard";

export function DashboardStatsGrid() {
  const { data: user, isLoading } = useUser();

  if (isLoading || !user || !user.calculatedMetrics) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((_, i) => (
          <StatsCard key={i} loading={true} index={i} />
        ))}
      </div>
    );
  }

  const { calculatedMetrics, height, weight } = user;
  const bmi = calculatedMetrics.bmi || 0;
  const bmr = calculatedMetrics.bmr || 0;
  const tdee = calculatedMetrics.tdee || 0;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-150">
      <div>
        <BmiCard bmi={bmi} />
      </div>
      <div>
        <BmrCard bmr={bmr} />
      </div>
      <div>
        <TdeeCard tdee={tdee} />
      </div>
      <div>
        <IdealWeightCard heightCm={height} currentWeight={weight} />
      </div>
    </div>
  );
}

// Animated chart & activity section — isolated client component
export function DashboardMainGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-7">
      {/* Chart Section */}
      <div className="lg:col-span-4 animate-in fade-in zoom-in-95 duration-500 fill-mode-both delay-300">
        <Card className="h-full min-h-120">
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
      <div className="lg:col-span-3 animate-in fade-in slide-in-from-right-4 duration-500 fill-mode-both delay-300">
        <RecentActivity />
      </div>
    </div>
  );
}
