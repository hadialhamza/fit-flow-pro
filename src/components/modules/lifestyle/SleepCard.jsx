"use client";

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Moon, Save, Star } from "lucide-react";
import { useLifestyle } from "@/hooks/useLifestyle";
import Loader from "@/components/ui/Loader";
import { Button } from "@/components/ui/Button";
import SelectGroup from "@/components/ui/SelectGroup";

export default function SleepCard({ date, data, isLoading }) {
  const { useUpdateSleep } = useLifestyle();
  const { mutate: updateSleep, isPending } = useUpdateSleep();

  const [hours, setHours] = useState("");
  const [quality, setQuality] = useState("");

  const qualities = ["Poor", "Fair", "Good", "Excellent"];

  // Generate options for Sleep Hours (4 to 12 in 0.5 steps)
  const hourOptions = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12].map(h => ({
    label: `${h} Hours`,
    value: h.toString()
  }));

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
    <Card className="h-full border-border/50 bg-card/40 backdrop-blur-xl shadow-sm relative overflow-hidden group">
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
              <SelectGroup
                label="Hours Slept"
                value={hours}
                onChange={setHours}
                options={hourOptions}
                placeholder="Select duration"
                icon={Moon}
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground flex items-center gap-2 px-1">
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
                className="w-full gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all font-bold"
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
