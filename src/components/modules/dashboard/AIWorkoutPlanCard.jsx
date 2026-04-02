"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Activity, RefreshCw, Flame, Hash, Clock, Dumbbell } from "lucide-react";
import { useUser } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import axiosInstance from "@/lib/axios";

export default function AIWorkoutPlanCard() {
  const { data: user } = useUser();
  const [workoutPlan, setWorkoutPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchWorkoutPlan = async (forceRefresh = false) => {
    if (!user) return;
    
    const today = new Date().toISOString().split("T")[0];
    const cacheKey = `ai_workout_${user._id}_${today}`;
    
    if (!forceRefresh) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setWorkoutPlan(JSON.parse(cached));
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    try {
      const payload = {
        goalType: user?.fitnessGoal?.goalType || "general fitness",
        bmi: user?.calculatedMetrics?.bmi,
        weight: user?.weight,
        targetWeight: user?.fitnessGoal?.targetWeight || user?.weight,
        fitnessLevel: user?.fitnessLevel,
        gender: user?.gender,
        age: user?.age,
      };

      const { data: result } = await axiosInstance.post("ai/workout-plan", payload);
      
      if (result.success && result.data) {
        setWorkoutPlan(result.data);
        localStorage.setItem(cacheKey, JSON.stringify(result.data));
      }
    } catch (error) {
      console.error("Failed to generate AI workout plan", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkoutPlan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  if (!user && !loading) return null;

  return (
    <div className="w-full bg-card border border-border rounded-xl">
      <div className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-border/50 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Sparkles className="text-primary w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-heading text-card-foreground">Daily AI Workout</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Customized perfectly for your goals</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => fetchWorkoutPlan(true)}
            disabled={loading}
            className="shrink-0"
          >
            <RefreshCw size={14} className={`mr-2 ${loading ? 'animate-spin text-primary' : ''}`} />
            Regenerate
          </Button>
        </div>

        {loading ? (
          <div className="space-y-6">
             <div className="h-6 bg-secondary/50 rounded w-3/4 animate-pulse mb-6" />
             <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
               {Array.from({ length: 3 }).map((_, i) => (
                 <div key={i} className="aspect-video bg-secondary/50 rounded-xl animate-pulse" />
               ))}
             </div>
          </div>
        ) : workoutPlan ? (
          <div className="space-y-8">
            {workoutPlan.greeting && (
              <p className="text-foreground/90 font-medium italic border-l-2 border-primary/50 pl-4 py-1">
                &quot;{workoutPlan.greeting}&quot;
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {workoutPlan.categories?.map((category, idx) => (
                <div key={idx} className="bg-background rounded-xl p-4 border border-border/50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                       {idx === 0 ? <Activity className="w-4 h-4 text-blue-500" /> : idx === 1 ? <Dumbbell className="w-4 h-4 text-primary" /> : <Flame className="w-4 h-4 text-orange-500" />}
                       {category.name}
                    </h3>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-md">
                      {category.duration}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {category.exercises?.map((ex, eIdx) => (
                      <div key={eIdx} className="bg-secondary/10 rounded-lg p-3 border border-border/50">
                        <p className="font-semibold text-xs text-foreground mb-1.5">{ex.name}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                           <span className="flex items-center gap-1"><Hash className="w-3 h-3 text-primary/70" /> {ex.sets} Sets</span>
                           <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3 text-primary/70" /> {ex.reps} Reps</span>
                        </div>
                        {ex.notes && (
                           <p className="text-[10px] text-muted-foreground/80 mt-2 bg-secondary/20 p-1.5 rounded-md">{ex.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-8 text-center border border-dashed border-border/50 rounded-xl">
             <p className="text-muted-foreground text-sm">We couldn&apos;t generate a workout plan at this moment. Please try again.</p>
          </div>
        )}
      </div>
    </div>
  );
}
