"use client";

import { motion } from "motion/react";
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
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <BmiCard bmi={bmi} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <BmrCard bmr={bmr} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <TdeeCard tdee={tdee} />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <IdealWeightCard heightCm={height} currentWeight={weight} />
      </motion.div>
    </div>
  );
}

// Animated chart & activity section — isolated client component
export function DashboardMainGrid() {
  return (
    <div className="grid gap-6 lg:grid-cols-7">
      {/* Chart Section */}
      <motion.div
        className="lg:col-span-4"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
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
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        className="lg:col-span-3"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
      >
        <RecentActivity />
      </motion.div>
    </div>
  );
}
