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
} from "recharts";

const data = [
  { day: "Mon", calories: 350 },
  { day: "Tue", calories: 480 },
  { day: "Wed", calories: 250 },
  { day: "Thu", calories: 600 },
  { day: "Fri", calories: 520 },
  { day: "Sat", calories: 750 },
  { day: "Sun", calories: 300 },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover/90 backdrop-blur-md border border-border p-3 rounded-xl shadow-xl">
        <p className="text-sm font-medium text-foreground">{`${payload[0].payload.day}`}</p>
        <p className="text-sm text-primary font-bold">
          {`${payload[0].value} kcal`}
        </p>
      </div>
    );
  }
  return null;
};

export default function WeeklyActivityChart() {
  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity={1} />
              <stop
                offset="100%"
                stopColor="var(--primary)"
                stopOpacity={0.6}
              />
            </linearGradient>
            <filter id="shadow" height="130%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
              <feOffset dx="2" dy="2" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="var(--border)"
            opacity={0.5}
          />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            dy={10}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: "var(--secondary)", opacity: 0.1, radius: 10 }}
          />
          <Bar
            dataKey="calories"
            radius={[6, 6, 0, 0]}
            barSize={32}
            fill="url(#barGradient)"
            style={{ filter: "url(#shadow)" }}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                className="transition-all duration-300 hover:opacity-80"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
