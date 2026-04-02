"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Droplet, Plus, Minus } from "lucide-react";
import { useLifestyle } from "@/hooks/useLifestyle";
import Loader from "@/components/ui/Loader";

export default function HydrationCard({ date, data, isLoading }) {
  const { useUpdateHydration } = useLifestyle();
  const { mutate: updateHydration, isPending } = useUpdateHydration();

  const currentIntake = data?.waterIntake || 0;
  const targetIntake = 8; // Recommended 8 glasses per day

  const handleUpdate = (newAmount) => {
    if (newAmount < 0) return;
    updateHydration({ date, waterIntake: newAmount });
  };

  const progressPercentage = Math.min(
    (currentIntake / targetIntake) * 100,
    100,
  );

  return (
    <Card className="h-full border-border/50 bg-card/40 backdrop-blur-xl shadow-sm relative overflow-hidden group">
      {/* Background decoration */}
      <div
        className="absolute bottom-0 left-0 w-full bg-blue-500/10 transition-all duration-700 ease-in-out"
        style={{ height: `${progressPercentage}%` }}
      />
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10" />

      <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
            <Droplet className="w-5 h-5" />
          </div>
          Hydration
        </CardTitle>
        <span className="text-sm font-medium text-muted-foreground">
          Target: {targetIntake} glasses
        </span>
      </CardHeader>

      <CardContent className="relative z-10 space-y-6">
        {isLoading ? (
          <div className="h-40 flex items-center justify-center">
            <Loader fullScreen={false} />
          </div>
        ) : (
          <>
            <div className="flex flex-col items-center justify-center py-6">
              <span className="text-5xl font-black text-blue-500 tracking-tighter">
                {currentIntake}
              </span>
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mt-1">
                Glasses
              </span>
            </div>

            <div className="flex items-center justify-center gap-6">
              <button
                onClick={() => handleUpdate(currentIntake - 1)}
                disabled={isPending || currentIntake === 0}
                className="w-14 h-14 rounded-full bg-secondary/20 hover:bg-secondary/40 flex items-center justify-center text-foreground transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 border border-border/50 shadow-sm"
              >
                <Minus className="w-6 h-6" />
              </button>

              <button
                onClick={() => handleUpdate(currentIntake + 1)}
                disabled={isPending}
                className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105 active:scale-95"
              >
                <Plus className="w-8 h-8" />
              </button>
            </div>

            <div className="pt-4 border-t border-border/50">
              <div className="w-full h-2 rounded-full bg-secondary/30 overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all duration-700 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="text-xs text-center text-muted-foreground mt-3 font-medium">
                {currentIntake >= targetIntake
                  ? "Hydration goal reached! 💧"
                  : `Drink ${
                      targetIntake - currentIntake
                    } more glasses to reach your goal.`}
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
