"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useTheme } from "next-themes";
import { format } from "date-fns";

export default function ClientWorkoutChart({ data }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        No workout data available
      </div>
    );
  }

  // Format data for chart
  const chartData = data.map((item) => ({
    date: format(new Date(item._id), "MMM dd"),
    workouts: item.totalWorkouts,
    calories: item.totalCalories,
    duration: Math.round(item.totalDuration / 60), // Convert to minutes
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorWorkouts" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid 
          strokeDasharray="3 3" 
          stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"} 
          strokeWidth={1.5}
        />
        <XAxis 
          dataKey="date" 
          stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"}
          style={{ fontSize: "12px", fontWeight: "600" }}
        />
        <YAxis 
          stroke={isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"}
          style={{ fontSize: "12px", fontWeight: "600" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: isDark ? "rgba(0,0,0,0.9)" : "rgba(255,255,255,0.95)",
            border: `2px solid ${isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)"}`,
            borderRadius: "12px",
            padding: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
          labelStyle={{
            color: isDark ? "#fff" : "#000",
            fontWeight: "bold",
            marginBottom: "8px",
          }}
          itemStyle={{
            color: isDark ? "#fff" : "#000",
            fontSize: "13px",
            fontWeight: "600",
          }}
        />
        <Area
          type="monotone"
          dataKey="workouts"
          stroke="hsl(var(--primary))"
          strokeWidth={3}
          fillOpacity={1}
          fill="url(#colorWorkouts)"
          name="Workouts"
        />
        <Area
          type="monotone"
          dataKey="calories"
          stroke="hsl(var(--accent))"
          strokeWidth={3}
          fillOpacity={1}
          fill="url(#colorCalories)"
          name="Calories"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
