'use client';

import SectionTitle from "@/components/ui/SectionTitle";
import { Calendar, TrendingUp } from "lucide-react";
import React, { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/* ---------------- WEEKLY DATA ---------------- */
const weeklyData = [
  { week: "W1", bench: 135, squat: 185, deadlift: 225 },
  { week: "W2", bench: 140, squat: 195, deadlift: 235 },
  { week: "W3", bench: 145, squat: 200, deadlift: 245 },
  { week: "W4", bench: 150, squat: 210, deadlift: 255 },
  { week: "W5", bench: 155, squat: 215, deadlift: 265 },
  { week: "W6", bench: 160, squat: 225, deadlift: 275 },
  { week: "W7", bench: 165, squat: 230, deadlift: 285 },
  { week: "W8", bench: 170, squat: 240, deadlift: 295 },
];

/* ---------------- MONTHLY DATA ---------------- */
const monthlyData = [
  { month: "M1", bench: 140, squat: 195, deadlift: 235 },
  { month: "M2", bench: 150, squat: 210, deadlift: 255 },
  { month: "M3", bench: 165, squat: 230, deadlift: 285 },
  { month: "M4", bench: 180, squat: 255, deadlift: 315 },
];

export default function PerformanceTrend() {
  const [view, setView] = useState("weekly");

  const chartData = view === "weekly" ? weeklyData : monthlyData;
  const xKey = view === "weekly" ? "week" : "month";

  const latest =
    view === "weekly"
      ? weeklyData[weeklyData.length - 1]
      : monthlyData[monthlyData.length - 1];

  return (
    <section className="bg-background text-foreground">
      <SectionTitle
        tag="Performance Insights"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="Performance Trend Visualization"
        subtitle="Track your strength progression over time with precision analytics and predictive insights."
        align="center"
        className="mb-8"
      />

      <div className="bg-secondary border border-border rounded-[var(--radius)] p-8 shadow-lg">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h3 className="text-2xl font-semibold mb-2">
              Strength Progression Timeline
            </h3>
            <p className="text-muted-foreground">
              {view === "weekly"
                ? "8-week progressive overload tracking"
                : "4-month strength development tracking"}
            </p>
          </div>

          {/* Toggle Buttons */}
          <div className="flex items-center gap-2 p-1 bg-background border border-border rounded-lg">
            <button
              onClick={() => setView("weekly")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${view === "weekly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
                }`}
            >
              Weekly
            </button>

            <button
              onClick={() => setView("monthly")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${view === "monthly"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
                }`}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Chart */}
        <div className="h-80 mb-8 bg-background border border-border rounded-[var(--radius)] p-6">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey={xKey} stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--background)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                }}
                labelStyle={{
                  color: "var(--foreground)",
                  fontWeight: "600",
                }}
              />

              <Line
                type="monotone"
                dataKey="bench"
                stroke="var(--primary)"
                strokeWidth={3}
                dot={{ fill: "var(--primary)", r: 4 }}
                isAnimationActive
                animationDuration={600}
                name="Bench Press"
              />

              <Line
                type="monotone"
                dataKey="squat"
                stroke="var(--accent)"
                strokeWidth={3}
                dot={{ fill: "var(--accent)", r: 4 }}
                isAnimationActive
                animationDuration={600}
                name="Squat"
              />

              <Line
                type="monotone"
                dataKey="deadlift"
                stroke="var(--ring)"
                strokeWidth={3}
                dot={{ fill: "var(--ring)", r: 4 }}
                isAnimationActive
                animationDuration={600}
                name="Deadlift"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {[
            {
              label: "Bench Press",
              value: `${latest.bench} lbs`,
              growth: view === "weekly" ? "+26%" : "+40%",
            },
            {
              label: "Squat",
              value: `${latest.squat} lbs`,
              growth: view === "weekly" ? "+30%" : "+45%",
            },
            {
              label: "Deadlift",
              value: `${latest.deadlift} lbs`,
              growth: view === "weekly" ? "+31%" : "+50%",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-background border border-border rounded-[var(--radius)] p-4"
            >
              <div className="text-sm text-muted-foreground mb-2">
                {item.label}
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-2xl font-bold">{item.value}</div>
                  <div className="text-xs text-muted-foreground">
                    Current max
                  </div>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-semibold">{item.growth}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Projection */}
        <div className="bg-background border border-accent/40 rounded-[var(--radius)] p-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h4 className="font-semibold mb-2">4-Week Projection</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Based on your current progression rate, you're projected to reach:
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-medium">
                <span className="px-3 py-2 bg-secondary border border-border rounded-md">
                  Bench: {latest.bench + 15} lbs
                </span>
                <span className="px-3 py-2 bg-secondary border border-border rounded-md">
                  Squat: {latest.squat + 25} lbs
                </span>
                <span className="px-3 py-2 bg-secondary border border-border rounded-md">
                  Deadlift: {latest.deadlift + 30} lbs
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}