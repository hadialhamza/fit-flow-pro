"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { BarChart3 } from "lucide-react";
import WeeklyActivityChart from "@/components/modules/dashboard/WeeklyActivityChart";
import RecentActivity from "@/components/modules/dashboard/RecentActivity";

export default function DashboardMainGrid() {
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
