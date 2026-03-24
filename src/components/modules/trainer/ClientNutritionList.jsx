"use client";

import { format } from "date-fns";
import { Apple, Flame } from "lucide-react";

export default function ClientNutritionList({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No nutrition data available
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {data.map((meal) => (
        <div
          key={meal._id}
          className="bg-secondary/30 rounded-lg p-4 border border-border/50"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <Apple className="w-4 h-4 text-accent" />
              <h3 className="font-bold text-foreground">{meal.mealName}</h3>
            </div>
            <span className="text-xs text-muted-foreground">
              {format(new Date(meal.createdAt), "MMM dd")}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Flame className="w-3 h-3 text-accent" />
            <span className="text-muted-foreground">
              {meal.calories} kcal
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground capitalize">
              {meal.mealType}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
