"use client";

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Moon, Save, Star } from "lucide-react";
import { useLifestyle } from "@/hooks/useLifestyle";
import Loader from "@/components/ui/Loader";
import { Button } from "@/components/ui/Button";

export default function SleepCard({ date, data, isLoading }) {
  const { useUpdateSleep } = useLifestyle();
  const { mutate: updateSleep, isPending } = useUpdateSleep();

  const [hours, setHours] = useState("");
  const [quality, setQuality] = useState("");

  const qualities = ["Poor", "Fair", "Good", "Excellent"];

  useEffect(() => {
    if (data?.sleep) {
      setHours(data.sleep.hours.toString());
      setQuality(data.sleep.quality);
    } else {
      setHours("");
      setQuality("");
    }
  }, [data]);

  const handleSave = () => {
    if (!hours || !quality) return;
    updateSleep({ date, hours: Number(hours), quality });
  };

  const getQualityColor = (q) => {
    switch (q) {
      case "Excellent":
        return "text-green-500 bg-green-500/10 border-green-500/30";
      case "Good":
        return "text-blue-500 bg-blue-500/10 border-blue-500/30";
      case "Fair":
        return "text-yellow-500 bg-yellow-500/10 border-yellow-500/30";
      case "Poor":
        return "text-red-500 bg-red-500/10 border-red-500/30";
      default:
        return "text-foreground bg-secondary/20 border-border";
    }
  };

  return (
    <Card className="h-full border-border/50 bg-card/40 backdrop-blur-xl shadow-lg relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl -mr-10 -mt-10" />

      <CardHeader className="relative z-10 flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
            <Moon className="w-5 h-5" />
          </div>
          Sleep Log
        </CardTitle>
        <span className="text-sm font-medium text-muted-foreground">
          Recovery
        </span>
      </CardHeader>

      <CardContent className="relative z-10 space-y-6 pt-4">
        {isLoading ? (
          <div className="h-40 flex items-center justify-center">
            <Loader fullScreen={false} />
          </div>
        ) : (
          <>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                Hours Slept <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="24"
                  step="0.5"
                  placeholder="e.g. 7.5"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground pointer-events-none">
                  hrs
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Star className="w-4 h-4 text-primary" />
                Sleep Quality <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {qualities.map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuality(q)}
                    className={`py-2 px-3 rounded-lg text-sm font-bold border transition-all duration-300 ${
                      quality === q
                        ? getQualityColor(q) +
                          " ring-2 ring-primary/40 shadow-sm scale-105"
                        : "bg-background text-muted-foreground hover:bg-secondary/20 border-border/50"
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border/50">
              <Button
                onClick={handleSave}
                disabled={isPending || !hours || !quality}
                className="w-full gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
              >
                {isPending ? (
                  <Loader size="sm" />
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save Sleep Log
                  </>
                )}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
