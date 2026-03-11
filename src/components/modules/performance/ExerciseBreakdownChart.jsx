"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";
import { Target, Award, TrendingUp } from "lucide-react";
import { useTheme } from "next-themes";

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "#8b5cf6",
  "#ec4899",
  "#06b6d4",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#6366f1",
  "#14b8a6",
];

export default function ExerciseBreakdownChart({ exercises, period }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Theme-aware colors
  const axisColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark ? "#1e293b" : "#e2e8f0";
  const textColor = isDark ? "#f8fafc" : "#0f172a";

  // Custom tooltip for bar chart
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background/95 backdrop-blur-sm border-2 border-primary/20 rounded-xl p-4 shadow-xl min-w-[200px]">
          <p className="font-bold text-foreground mb-3 text-sm border-b border-border pb-2">
            {data.name}
          </p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Sessions:</span>
              <span className="text-sm font-bold text-primary">{data.count}x</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Calories:</span>
              <span className="text-sm font-bold text-accent">{data.totalCalories} kcal</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted-foreground">Duration:</span>
              <span className="text-sm font-bold text-foreground">
                {Math.round(data.totalDuration / 60)} min
              </span>
            </div>
            {data.avgSets > 0 && (
              <div className="flex justify-between items-center pt-2 border-t border-border/50">
                <span className="text-xs text-muted-foreground">Avg Sets:</span>
                <span className="text-sm font-semibold text-foreground">{data.avgSets}</span>
              </div>
            )}
            {data.avgReps > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">Avg Reps:</span>
                <span className="text-sm font-semibold text-foreground">{data.avgReps}</span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  // Prepare data for pie chart (top 5)
  const pieData = exercises.slice(0, 5).map((ex, index) => ({
    name: ex.name,
    value: ex.count,
    color: COLORS[index % COLORS.length],
  }));

  // Custom label for pie chart
  const renderCustomLabel = ({ name, percent }) => {
    return `${name} (${(percent * 100).toFixed(0)}%)`;
  };

  // Empty state
  if (!exercises || exercises.length === 0) {
    return (
      <div className="bg-background border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">
              Top Exercises
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Most performed exercises
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Target className="w-16 h-16 text-muted-foreground/20 mb-4" />
          <p className="text-muted-foreground font-medium">No exercise data available</p>
          <p className="text-sm text-muted-foreground/70 mt-1">
            Complete workouts to see your top exercises
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">
              Top Exercises
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {period === "weekly" ? "Last 7 Days" : "Last 30 Days"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-accent bg-accent/10 px-3 py-1.5 rounded-full">
          <Award className="w-3 h-3" />
          <span className="font-semibold">{exercises.length} Exercises</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Bar Chart */}
        <div className="bg-secondary/20 rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-bold text-foreground">Exercise Frequency</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={exercises.slice(0, 8)} layout="vertical">
              <defs>
                {exercises.slice(0, 8).map((_, index) => (
                  <linearGradient key={index} id={`gradient-${index}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={COLORS[index % COLORS.length]} stopOpacity={0.8} />
                    <stop offset="100%" stopColor={COLORS[index % COLORS.length]} stopOpacity={0.4} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.3} />
              <XAxis 
                type="number" 
                stroke={axisColor}
                style={{ fontSize: "11px", fontWeight: "600", fill: textColor }}
                tickLine={false}
                tick={{ fill: textColor }}
              />
              <YAxis
                dataKey="name"
                type="category"
                width={100}
                stroke={axisColor}
                style={{ fontSize: "11px", fontWeight: "600", fill: textColor }}
                tickLine={false}
                tick={{ fill: textColor }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "hsl(var(--primary))", opacity: 0.1 }} />
              <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                {exercises.slice(0, 8).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={`url(#gradient-${index})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-secondary/20 rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-4 h-4 text-accent" />
            <h3 className="text-sm font-bold text-foreground">Top 5 Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                style={{ fontSize: "11px", fontWeight: "600", fill: textColor }}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? "#020617" : "#ffffff",
                  border: `2px solid ${isDark ? "#1e293b" : "#e2e8f0"}`,
                  borderRadius: "8px",
                  color: textColor
                }}
                itemStyle={{ color: textColor }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Exercise Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {exercises.slice(0, 9).map((exercise, index) => (
          <div
            key={index}
            className="group relative overflow-hidden bg-gradient-to-br from-secondary/50 to-secondary/20 rounded-xl p-4 border border-border hover:border-primary/50 transition-all hover:shadow-md"
          >
            {/* Rank Badge */}
            <div 
              className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black"
              style={{ 
                backgroundColor: `${COLORS[index % COLORS.length]}20`,
                color: COLORS[index % COLORS.length]
              }}
            >
              #{index + 1}
            </div>

            {/* Color Indicator */}
            <div
              className="w-1 h-full absolute left-0 top-0 rounded-r-full"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />

            <div className="pl-2">
              <h4 className="font-bold text-foreground text-sm mb-3 pr-8 line-clamp-1">
                {exercise.name}
              </h4>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-background/50 rounded-lg p-2">
                  <p className="text-muted-foreground text-[10px] uppercase tracking-wider mb-1">
                    Sessions
                  </p>
                  <p className="font-bold text-foreground">{exercise.count}x</p>
                </div>
                <div className="bg-background/50 rounded-lg p-2">
                  <p className="text-muted-foreground text-[10px] uppercase tracking-wider mb-1">
                    Calories
                  </p>
                  <p className="font-bold text-accent">{exercise.totalCalories}</p>
                </div>
              </div>

              {(exercise.avgSets > 0 || exercise.avgReps > 0) && (
                <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
                  {exercise.avgSets > 0 && (
                    <span className="bg-background/50 px-2 py-1 rounded">
                      {exercise.avgSets} sets
                    </span>
                  )}
                  {exercise.avgReps > 0 && (
                    <span className="bg-background/50 px-2 py-1 rounded">
                      {exercise.avgReps} reps
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
