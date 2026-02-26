"use client";

import { useUser } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/Card";
import {
  Target,
  Clock,
  Flame,
  TrendingDown,
  TrendingUp,
  Scale,
  CheckCircle2,
} from "lucide-react";

const GOAL_META = {
  lose_weight: {
    label: "Lose Weight",
    icon: TrendingDown,
    color: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    barColor: "bg-green-500",
  },
  maintain_weight: {
    label: "Maintain Weight",
    icon: Scale,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    barColor: "bg-blue-500",
  },
  gain_muscle: {
    label: "Gain Muscle",
    icon: TrendingUp,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    barColor: "bg-yellow-500",
  },
};

export default function ActiveGoalCard() {
  const { data: user } = useUser();

  if (!user?.fitnessGoal) return null;

  const { fitnessGoal, weight: currentWeight } = user;
  const {
    goalType,
    startWeight,
    targetWeight,
    deadline,
    adjustedDailyCalories,
    weeklyPace,
  } = fitnessGoal;

  const meta = GOAL_META[goalType] || GOAL_META.lose_weight;
  const Icon = meta.icon;

  // Countdown
  const deadlineDate = new Date(deadline);
  const today = new Date();
  const daysLeft = Math.max(
    0,
    Math.ceil((deadlineDate - today) / (1000 * 60 * 60 * 24)),
  );
  const isComplete = daysLeft === 0;

  // Progress
  const isLose = goalType === "lose_weight";
  const isMaintain = goalType === "maintain_weight";
  let progress = 0;
  if (!isMaintain && startWeight != null && startWeight !== targetWeight) {
    const totalChange = Math.abs(startWeight - targetWeight);
    const achievedChange = Math.abs(
      startWeight - (currentWeight ?? startWeight),
    );
    progress = Math.min(100, Math.round((achievedChange / totalChange) * 100));
  } else if (isMaintain) {
    progress = 100;
  }

  // Remaining weight
  const remainingKg = isMaintain
    ? 0
    : Math.abs((currentWeight ?? startWeight) - targetWeight).toFixed(1);

  return (
    <Card
      hoverEffect={false}
      className="border-border/60 bg-background/80 backdrop-blur-md overflow-hidden"
    >
      {/* Top accent bar */}
      <div className={`h-1 w-full ${meta.barColor} opacity-70`} />

      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${meta.bg}`}
            >
              <Icon size={18} className={meta.color} />
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Active Goal
              </p>
              <p className={`text-sm font-bold ${meta.color}`}>{meta.label}</p>
            </div>
          </div>
          {isComplete ? (
            <CheckCircle2 size={20} className="text-green-500" />
          ) : (
            <div className="flex items-center gap-1.5 bg-secondary/50 px-3 py-1.5 rounded-full">
              <Clock size={13} className="text-muted-foreground" />
              <span className="text-xs font-bold text-foreground">
                {daysLeft}d left
              </span>
            </div>
          )}
        </div>

        {/* Weight Journey */}
        {!isMaintain && (
          <div className="flex items-center justify-between text-sm">
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Start</p>
              <p className="font-bold text-foreground">
                {startWeight ?? "—"} kg
              </p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="h-px flex-1 bg-border" />
              <Target size={14} className="mx-2 text-primary" />
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground">Target</p>
              <p className="font-bold text-foreground">{targetWeight} kg</p>
            </div>
          </div>
        )}

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground font-medium">Progress</span>
            <span className={`font-bold ${meta.color}`}>{progress}%</span>
          </div>
          <div className="h-2.5 w-full bg-secondary/60 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${meta.barColor}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          {!isMaintain && (
            <p className="text-xs text-muted-foreground text-right">
              {remainingKg} kg remaining
            </p>
          )}
        </div>

        {/* Calorie Budget */}
        <div className="flex items-center gap-2 bg-primary/5 border border-primary/15 rounded-xl px-4 py-3">
          <Flame size={16} className="text-primary shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">
              Daily Calorie Budget
            </p>
          </div>
          <span className="font-extrabold text-primary text-base">
            {adjustedDailyCalories}{" "}
            <span className="text-xs font-semibold opacity-70">kcal</span>
          </span>
        </div>

        {weeklyPace > 0 && (
          <p className="text-xs text-muted-foreground text-center">
            Target pace:{" "}
            <span className="font-semibold text-foreground">
              {weeklyPace} kg / week
            </span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
