"use client";

import { motion } from "motion/react";
import StatsCard from "@/components/modules/dashboard/StatsCard";
import RecentActivity from "@/components/modules/dashboard/RecentActivity";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Activity, Flame, Timer, TrendingUp, BarChart3 } from "lucide-react";
import { useUser } from "@/hooks/useAuth";
import WeeklyActivityChart from "@/components/modules/dashboard/WeeklyActivityChart";

export function DashboardStatsGrid() {
  const { isLoading } = useUser();

  const statsData = [
    {
      title: "Total Workouts",
      value: "12",
      change: "+2.5%",
      icon: Activity,
      trend: "up",
    },
    {
      title: "Calories Burned",
      value: "2,340",
      change: "+12%",
      icon: Flame,
      trend: "up",
    },
    {
      title: "Active Minutes",
      value: "340",
      change: "-5.4%",
      icon: Timer,
      trend: "down",
    },
    {
      title: "Progress",
      value: "85%",
      change: "+4%",
      icon: TrendingUp,
      trend: "up",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((_, i) => (
          <StatsCard key={i} loading={true} index={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * (i + 1) }}
        >
          <StatsCard {...stat} index={i} />
        </motion.div>
      ))}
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
