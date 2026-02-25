'use client';

import SectionTitle from "@/components/ui/SectionTitle";
import {
  Calendar,
  Target,
  TrendingDown,
  TrendingUp,
  Activity,
} from "lucide-react";
import React, { useState } from "react";

export default function Comparison() {

  const [view, setView] = useState("weekly");

  const weeklyData = [
    {
      icon: <Activity className="w-5 h-5" />,
      title: "Calories Burned",
      current: "3,450",
      previous: "3,038",
      change: "+412",
      percent: "+13.6%",
      positive: true,
      iconBg: "bg-blue-500/15",
      iconColor: "text-blue-500",
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Workouts",
      current: "8",
      previous: "6",
      change: "+2",
      percent: "+33.3%",
      positive: true,
      iconBg: "bg-purple-500/15",
      iconColor: "text-purple-500",
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Consistency",
      current: "85%",
      previous: "92%",
      change: "-7%",
      percent: "-7.6%",
      positive: false,
      iconBg: "bg-orange-500/15",
      iconColor: "text-orange-500",
    },
  ];

  const weeklySummary = {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Overall Performance Summary",
    description:
      "You're showing strong improvement in activity volume this week. Focus on maintaining consistency to maximize results. Consider scheduling rest days strategically to prevent burnout.",

    highlights: [
      {
        label: "Calories",
        percent: "+13.6%",
        positive: true,
      },
      {
        label: "Workouts",
        percent: "+33.3%",
        positive: true,
      },
      {
        label: "Consistency",
        percent: "-7.6%",
        positive: false,
      },
    ],
  };

  const monthlyData = [
    {
      icon: <Activity className="w-5 h-5" />,
      title: "Calories Burned",
      current: "14,820",
      previous: "13,150",
      change: "+1,670",
      percent: "+12.7%",
      positive: true,
      iconBg: "bg-blue-500/15",
      iconColor: "text-blue-500",
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Workouts",
      current: "26",
      previous: "21",
      change: "+5",
      percent: "+23.8%",
      positive: true,
      iconBg: "bg-purple-500/15",
      iconColor: "text-purple-500",
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Consistency",
      current: "88%",
      previous: "91%",
      change: "-3%",
      percent: "-3.3%",
      positive: false,
      iconBg: "bg-orange-500/15",
      iconColor: "text-orange-500",
    },
  ];

  const monthlySummary = {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Overall Performance Summary",
    description:
      "This month shows steady progress across all your activities. Keep up the momentum and aim for balanced routines. Consider reviewing your goals for the next month to stay on track.",

    highlights: [
      {
        label: "Calories",
        percent: "+12.7%",
        positive: true,
      },
      {
        label: "Workouts",
        percent: "+23.8%",
        positive: true,
      },
      {
        label: "Consistency",
        percent: "-3.3%",
        positive: false,
      },
    ],
  };

  const comparisonData = view === "weekly" ? weeklyData : monthlyData;
  const comparisonSummary = view === "weekly" ? weeklySummary : monthlySummary;

  return (
    <section className="py-16 px-6 bg-background text-foreground">
      <SectionTitle
        tag="Smart Comparison"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="Week-Over-Week Analysis"
        subtitle="Track your progress with intelligent comparisons that highlight improvements and opportunities."
        align="center"
        className="mb-8"
      />

      <div className="max-w-5xl mx-auto">
        {/* Period Selector */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 p-1 bg-secondary border border-border rounded-[var(--radius)]">

            {/* Weekly Button */}
            <button
              onClick={() => setView("weekly")}
              className={`px-5 py-2 rounded-[var(--radius)] text-sm font-medium transition ${view === "weekly"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
                }
          `}
            >
              This Week vs Last Week
            </button>

            {/* Monthly Button */}
            <button
              onClick={() => setView("monthly")}
              className={`px-5 py-2 rounded-[var(--radius)] text-sm font-medium transition ${view === "monthly"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
                }
          `}
            >
              This Month vs Last Month
            </button>
          </div>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {comparisonData.map((item, index) => (
            <div
              key={index}
              className="bg-secondary border border-border rounded-[var(--radius)] overflow-hidden hover:shadow-lg transition"
            >
              <div className="p-6 border-b border-border">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-[var(--radius)] ${item.iconBg} ${item.iconColor} flex items-center justify-center`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="px-6">
                <div className="mb-4">
                  <div className="text-sm text-muted-foreground mb-2">
                    This Week
                  </div>
                  <div className="text-3xl font-bold mb-1">
                    {item.current}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-muted-foreground mb-2">
                    Last Week
                  </div>
                  <div className="text-xl font-semibold text-muted-foreground">
                    {item.previous}
                  </div>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-[var(--radius)] flex items-center justify-center ${item.positive
                        ? "bg-green-500/15 text-green-500"
                        : "bg-red-500/15 text-red-500"
                        }`}
                    >
                      {item.positive ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {item.positive ? "Improvement" : "Decline"}
                    </span>
                  </div>

                  <div className="text-right">
                    <div
                      className={`text-xl font-bold ${item.positive
                        ? "text-green-500"
                        : "text-red-500"
                        }`}
                    >
                      {item.change}
                    </div>
                    <div
                      className={`text-xs ${item.positive
                        ? "text-green-500"
                        : "text-red-500"
                        }`}
                    >
                      {item.percent}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 mb-6 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.positive
                      ? "bg-gradient-to-r from-green-400 to-emerald-600"
                      : "bg-gradient-to-r from-red-400 to-rose-600"
                      }`}
                    style={{ width: "85%" }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="mt-6 bg-secondary border border-border rounded-[var(--radius)] p-6">
          <div className="flex items-start gap-4">

            <div className="w-12 h-12 rounded-[var(--radius)] bg-primary/70 p-2 text-primary-foreground flex items-center justify-center">
              {comparisonSummary.icon}
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-2">
                {comparisonSummary.title}
              </h4>

              <p className="text-muted-foreground mb-4">
                {comparisonSummary.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {comparisonSummary.highlights.map((item, index) => (
                  <div
                    key={index}
                    className={`px-3 py-2 rounded-[var(--radius)] text-xs font-medium border
                      ${item.positive
                        ? "bg-green-500/10 border-green-500/30 text-green-500"
                        : "bg-red-500/10 border-red-500/30 text-red-500"
                      }
            `}
                  >
                    {item.percent} {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}