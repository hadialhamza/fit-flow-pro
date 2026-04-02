"use client";

import React from "react";
import {
  BarChart3,
  Download,
  Calendar,
  FileText,
  TrendingUp,
  Users,
  Zap,
  MousePointer2,
  Clock,
  Share2,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { motion } from "motion/react";

import { useAnalytics } from "@/hooks/useAnalytics";
import Loader from "@/components/ui/Loader";

const ReportsPage = () => {
  const { useGetPlatformStats, useGetGrowthData, useGetWorkoutTrends, handleExport } = useAnalytics();

  const { data: platformStats, isLoading: statsLoading } = useGetPlatformStats();
  const { data: growthData, isLoading: growthLoading } = useGetGrowthData();
  const { data: workoutTrends, isLoading: trendsLoading } = useGetWorkoutTrends();

  const isLoading = statsLoading || growthLoading || trendsLoading;

  if (isLoading) {
    return (
      <div className="h-[70vh] flex flex-col items-center justify-center gap-4">
        <Loader />
        <p className="text-muted-foreground font-black uppercase text-xs tracking-widest animate-pulse">
          Synthesizing Intelligence...
        </p>
      </div>
    );
  }

  const metrics = [
    {
      label: "Total Users",
      value: platformStats?.totalUsers?.toLocaleString() || "0",
      trend: "Live",
      positive: true,
      icon: Users,
    },
    {
      label: "User Retention",
      value: platformStats?.retentionRate || "0.0%",
      trend: "+2.1%",
      positive: true,
      icon: TrendingUp,
    },
    {
      label: "Session Completion",
      value: platformStats?.completionRate || "0.0%",
      trend: "Overall",
      positive: true,
      icon: BarChart3,
    },
    {
      label: "Total Trainers",
      value: platformStats?.totalTrainers?.toLocaleString() || "0",
      trend: "Verified",
      positive: true,
      icon: Zap,
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
            <BarChart3 className="h-4 w-4" /> Intelligence Dashboard
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            Analytics & Strategic Reports
          </h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={<Calendar className="w-4 h-4" />}>
            Quarterly View
          </Button>
          <Button icon={<Download className="w-4 h-4" />} onClick={() => handleExport("users")}>
            Export CSV
          </Button>
        </div>
      </div>

      {/* Core Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <Card key={i} className="border-border/50 bg-card/60 rounded-2xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <metric.icon className="h-5 w-5" />
              </div>
              <div
                className={`flex items-center text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${metric.positive ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}
              >
                {metric.positive ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {metric.trend}
              </div>
            </div>
            <h3 className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">
              {metric.label}
            </h3>
            <p className="text-2xl font-black">{metric.value}</p>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Platform Growth */}
        <Card className="p-8 border-border/50 bg-card/50 rounded-2xl shadow-xl shadow-primary/5">
          <h3 className="text-base font-black tracking-tight mb-8 flex items-center gap-3 uppercase">
            Platform Growth (6M)
            <div className="px-2 py-0.5 rounded bg-secondary text-[8px] font-black text-muted-foreground uppercase tracking-wider">
              Real-time
            </div>
          </h3>
          <div className="h-75 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData || []}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0.3}
                    />
                    <stop
                      offset="95%"
                      stopColor="hsl(var(--primary))"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  stroke="#888"
                  fontSize={10}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="#888"
                  fontSize={10}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderRadius: "12px",
                    border: "1px solid hsl(var(--border))",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="users"
                  name="Users"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  fill="url(#colorUsers)"
                />
                <Area
                  type="monotone"
                  dataKey="engagement"
                  name="Workouts"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="transparent"
                  strokeDasharray="5 5"
                />
                <Area
                  type="monotone"
                  dataKey="trainers"
                  name="Trainers"
                  stroke="#fbbf24"
                  strokeWidth={2}
                  fill="transparent"
                  strokeDasharray="3 3"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Workout Trends */}
        <Card className="p-8 border-border/50 bg-card/50 rounded-2xl shadow-xl shadow-primary/5">
          <h3 className="text-base font-black tracking-tight mb-8 uppercase">
            Most Popular Categories
          </h3>
          <div className="h-75 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workoutTrends || []}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(255,255,255,0.03)"
                />
                <XAxis
                  dataKey="_id"
                  stroke="#888"
                  fontSize={10}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  stroke="#888"
                  fontSize={10}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderRadius: "12px",
                    border: "1px solid hsl(var(--border))",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {(workoutTrends || []).map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        index === 0
                          ? "hsl(var(--primary))"
                          : "rgba(120,120,120,0.2)"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Recent Reports / Export Table */}
      <Card className="border-border/50 bg-card/40 rounded-2xl overflow-hidden">
        <CardHeader className="p-6 border-b border-border/50 bg-secondary/10 flex flex-row items-center justify-between">
          <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <FileText className="h-4 w-4" /> Available Database Audits
          </CardTitle>
          <span className="text-[10px] text-muted-foreground italic font-medium uppercase">
            Export directly to CSV
          </span>
        </CardHeader>
        <div className="divide-y divide-border/50">
          {[
            {
              title: "Full User Directory",
              description: "Comprehensive list of all registered users and their roles.",
              type: "users",
              icon: Users,
            },
            {
              title: "Workout Activity Log",
              description: "Detailed history of workout sessions and category distributions.",
              type: "workouts",
              icon: Zap,
            },
          ].map((report, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-6 hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-secondary group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <report.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-tight">
                    {report.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase mt-1">
                    {report.description}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  icon={<Download className="h-4 w-4" />}
                  onClick={() => handleExport(report.type)}
                >
                  Generate CSV
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ReportsPage;
