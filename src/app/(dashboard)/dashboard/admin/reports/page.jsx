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
import { motion } from "framer-motion";

const ReportsPage = () => {
  // Mock Analytics Data
  const growthData = [
    { name: "Jan", users: 400, trainers: 24, engagement: 2400 },
    { name: "Feb", users: 600, trainers: 28, engagement: 3100 },
    { name: "Mar", users: 900, trainers: 35, engagement: 4500 },
    { name: "Apr", users: 1500, trainers: 48, engagement: 6200 },
    { name: "May", users: 2100, trainers: 55, engagement: 7800 },
    { name: "Jun", users: 2800, trainers: 72, engagement: 9400 },
  ];

  const conversionData = [
    { name: "Mon", rate: 5.2 },
    { name: "Tue", rate: 4.8 },
    { name: "Wed", rate: 6.1 },
    { name: "Thu", rate: 7.4 },
    { name: "Fri", rate: 5.9 },
    { name: "Sat", rate: 8.2 },
    { name: "Sun", rate: 7.8 },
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
          <Button icon={<Download className="w-4 h-4" />}>Export PDF</Button>
        </div>
      </div>

      {/* Core Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "User Retention",
            value: "82.4%",
            trend: "+2.1%",
            positive: true,
            icon: Users,
          },
          {
            label: "Total Revenue",
            value: "$42,850",
            trend: "+12.5%",
            positive: true,
            icon: Zap,
          },
          {
            label: "Session Completion",
            value: "76.2%",
            trend: "-0.5%",
            positive: false,
            icon: BarChart3,
          },
          {
            label: "Conversion Rate",
            value: "6.8%",
            trend: "+0.4%",
            positive: true,
            icon: MousePointer2,
          },
        ].map((metric, i) => (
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
          <h3 className="text-lg font-black tracking-tight mb-8 flex items-center gap-3">
            Platform Growth
            <div className="px-2 py-0.5 rounded bg-secondary text-[8px] font-black text-muted-foreground uppercase tracking-wider">
              Historical
            </div>
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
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
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  fill="url(#colorUsers)"
                />
                <Area
                  type="monotone"
                  dataKey="trainers"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Conversion Trends */}
        <Card className="p-8 border-border/50 bg-card/50 rounded-2xl shadow-xl shadow-primary/5">
          <h3 className="text-lg font-black tracking-tight mb-8">
            Conversion Pulse (7D)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(255,255,255,0.03)"
                />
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
                  cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderRadius: "12px",
                    border: "1px solid hsl(var(--border))",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                />
                <Bar dataKey="rate" radius={[6, 6, 0, 0]}>
                  {conversionData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.rate > 6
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
            <FileText className="h-4 w-4" /> Available Reports
          </CardTitle>
          <span className="text-[10px] text-muted-foreground italic font-medium">
            Auto-generated monthly
          </span>
        </CardHeader>
        <div className="divide-y divide-border/50">
          {[
            {
              title: "Engagement Audit - Feb 2026",
              size: "2.4 MB",
              type: "PDF",
              date: "2026-03-01",
            },
            {
              title: "Trainer Performance Index Q1",
              size: "1.8 MB",
              type: "XLSX",
              date: "2026-02-15",
            },
            {
              title: "User Migration & Retention Analysis",
              size: "4.1 MB",
              type: "PDF",
              date: "2026-02-01",
            },
          ].map((report, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-6 hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-secondary group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-sm tracking-tight">
                    {report.title}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase mt-1">
                    {report.date} • {report.size}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className="p-2 hover:bg-secondary rounded-lg transition-all text-muted-foreground"
                  title="Share"
                >
                  <Share2 className="h-4 w-4" />
                </button>
                <button
                  className="p-2 hover:bg-primary hover:text-white rounded-lg transition-all"
                  title="Download"
                >
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ReportsPage;
