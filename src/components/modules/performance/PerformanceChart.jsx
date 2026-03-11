"use client";

import { format, parseISO } from "date-fns";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  LabelList,
} from "recharts";
import { Activity, TrendingUp, Zap } from "lucide-react";
import { useTheme } from "next-themes";

export default function PerformanceChart({ data, period }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Theme-aware colors
  const axisColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark ? "#1e293b" : "#e2e8f0";
  const textColor = isDark ? "#f8fafc" : "#0f172a";
  const labelColor = isDark ? "#10b981" : "#059669"; // Primary color for labels

  // Format data for chart - handle empty data
  const chartData = data && data.length > 0 
    ? data.map((item) => ({
        date: format(parseISO(item._id), period === "weekly" ? "EEE" : "MMM dd"),
        fullDate: format(parseISO(item._id), "MMM dd, yyyy"),
        workouts: item.totalWorkouts || 0,
        calories: item.totalCalories || 0,
        duration: Math.round((item.totalDuration || 0) / 60), // Convert to minutes
      }))
    : [];

  // Custom label renderer for bars
  const renderBarLabel = (props) => {
    const { x, y, width, value } = props;
    if (value === 0) return null;
    return (
      <text
        x={x + width / 2}
        y={y - 5}
        fill={labelColor}
        textAnchor="middle"
        fontSize="12"
        fontWeight="bold"
      >
        {value}
      </text>
    );
  };

  // Custom tooltip with better styling
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background/95 backdrop-blur-sm border-2 border-primary/30 rounded-xl p-4 shadow-2xl">
          <p className="font-bold text-foreground mb-3 text-sm border-b border-border pb-2">
            📅 {payload[0].payload.fullDate}
          </p>
          <div className="space-y-2">
            {payload.map((entry, index) => (
              <div key={index} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full shadow-lg" 
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-xs font-medium text-muted-foreground">
                    {entry.name}:
                  </span>
                </div>
                <span className="text-sm font-bold" style={{ color: entry.color }}>
                  {entry.value}
                  {entry.name === "Calories" && " kcal"}
                  {entry.name === "Duration" && " min"}
                  {entry.name === "Workouts" && " sessions"}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  // Empty state
  if (!chartData || chartData.length === 0) {
    return (
      <div className="bg-background border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-heading font-bold text-foreground">
            {period === "weekly" ? "Weekly" : "Monthly"} Activity Trend
          </h2>
        </div>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Activity className="w-16 h-16 text-muted-foreground/20 mb-4" />
          <p className="text-muted-foreground font-medium">No workout data available</p>
          <p className="text-sm text-muted-foreground/70 mt-1">
            Start logging workouts to see your progress
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background border-2 border-border/50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 shadow-inner">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">
              {period === "weekly" ? "Weekly" : "Monthly"} Activity Trend
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Track your daily performance metrics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20 shadow-sm">
          <TrendingUp className="w-3 h-3" />
          <span className="font-semibold">Active</span>
        </div>
      </div>

      {/* Workouts Bar Chart */}
      <div className="mb-8 bg-secondary/30 rounded-xl p-5 border-2 border-primary/20 shadow-inner backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Daily Workout Sessions</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="workoutGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
              </linearGradient>
              <filter id="shadow" height="200%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.4"/>
              </filter>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={isDark ? "#334155" : "#cbd5e1"} 
              opacity={0.6}
              strokeWidth={1.5}
            />
            <XAxis
              dataKey="date"
              stroke={axisColor}
              style={{ fontSize: "12px", fontWeight: "700", fill: textColor }}
              tickLine={false}
              tick={{ fill: textColor }}
            />
            <YAxis 
              stroke={axisColor}
              style={{ fontSize: "12px", fontWeight: "700", fill: textColor }}
              tickLine={false}
              allowDecimals={false}
              tick={{ fill: textColor }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(var(--primary))", opacity: 0.2 }} />
            <Bar 
              dataKey="workouts" 
              fill="url(#workoutGradient)" 
              radius={[10, 10, 0, 0]}
              name="Workouts"
              filter="url(#shadow)"
              strokeWidth={2}
              stroke="hsl(var(--primary))"
            >
              <LabelList dataKey="workouts" content={renderBarLabel} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Calories & Duration Area Chart */}
      <div className="bg-secondary/30 rounded-xl p-5 border-2 border-accent/20 shadow-inner backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-accent" />
          <h3 className="text-sm font-bold text-foreground">
            Calories Burned & Duration
          </h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="caloriesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.6} />
                <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="durationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.6} />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke={isDark ? "#334155" : "#cbd5e1"} 
              opacity={0.6}
              strokeWidth={1.5}
            />
            <XAxis
              dataKey="date"
              stroke={axisColor}
              style={{ fontSize: "12px", fontWeight: "700", fill: textColor }}
              tickLine={false}
              tick={{ fill: textColor }}
            />
            <YAxis 
              stroke={axisColor}
              style={{ fontSize: "12px", fontWeight: "700", fill: textColor }}
              tickLine={false}
              tick={{ fill: textColor }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: "20px" }}
              iconType="circle"
              formatter={(value) => <span style={{ color: textColor, fontWeight: 700 }}>{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="calories"
              stroke="hsl(var(--accent))"
              strokeWidth={4}
              fill="url(#caloriesGradient)"
              name="Calories"
              dot={{ fill: "hsl(var(--accent))", r: 6, strokeWidth: 3, stroke: isDark ? "#020617" : "#fff" }}
              activeDot={{ r: 8, strokeWidth: 3, fill: "hsl(var(--accent))", stroke: "#fff" }}
            >
              <LabelList 
                dataKey="calories" 
                position="top" 
                style={{ fill: "hsl(var(--accent))", fontSize: "12px", fontWeight: "bold" }}
                formatter={(value) => value > 0 ? value : ""}
              />
            </Area>
            <Area
              type="monotone"
              dataKey="duration"
              stroke="hsl(var(--primary))"
              strokeWidth={4}
              fill="url(#durationGradient)"
              name="Duration"
              dot={{ fill: "hsl(var(--primary))", r: 6, strokeWidth: 3, stroke: isDark ? "#020617" : "#fff" }}
              activeDot={{ r: 8, strokeWidth: 3, fill: "hsl(var(--primary))", stroke: "#fff" }}
            >
              <LabelList 
                dataKey="duration" 
                position="bottom" 
                style={{ fill: "hsl(var(--primary))", fontSize: "12px", fontWeight: "bold" }}
                formatter={(value) => value > 0 ? value : ""}
              />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
