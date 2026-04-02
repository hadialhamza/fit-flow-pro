"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Utensils, RefreshCw, Drumstick, Wheat, Droplet, Info } from "lucide-react";
import { useUser } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import axiosInstance from "@/lib/axios";

export default function AINutritionPlanCard() {
  const { data: user } = useUser();
  const [nutritionPlan, setNutritionPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchNutritionPlan = async (forceRefresh = false) => {
    if (!user) return;
    
    const today = new Date().toISOString().split("T")[0];
    const cacheKey = `ai_nutrition_${user._id}_${today}`;
    
    if (!forceRefresh) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setNutritionPlan(JSON.parse(cached));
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
        tdee: user?.calculatedMetrics?.tdee || 2000,
        gender: user?.gender,
        age: user?.age,
      };

      const { data: result } = await axiosInstance.post("ai/nutrition-plan", payload);
      
      if (result.success && result.data) {
        setNutritionPlan(result.data);
        localStorage.setItem(cacheKey, JSON.stringify(result.data));
      }
    } catch (error) {
      console.error("Failed to generate AI nutrition plan", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNutritionPlan();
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
              <h2 className="text-lg font-bold font-heading text-card-foreground">Daily AI Nutrition</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Meal suggestions based on your body metrics</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => fetchNutritionPlan(true)}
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
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
               {Array.from({ length: 4 }).map((_, i) => (
                 <div key={i} className="aspect-4/3 bg-secondary/50 rounded-xl animate-pulse" />
               ))}
             </div>
          </div>
        ) : nutritionPlan ? (
          <div className="space-y-8">
            {nutritionPlan.greeting && (
              <p className="text-foreground/90 font-medium italic border-l-2 border-primary/50 pl-4 py-1">
                &quot;{nutritionPlan.greeting}&quot;
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {nutritionPlan.meals?.map((meal, idx) => (
                <div key={idx} className="bg-background rounded-xl p-4 border border-border/50 flex flex-col justify-between group hover:border-primary/30 transition-all">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-primary/20 bg-primary/5 text-primary">
                        {meal.type}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-secondary">
                        <Utensils className="w-3 h-3" />
                        {meal.calories} kcal
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">{meal.name}</h4>
                      {meal.why && (
                         <p className="text-[10px] text-muted-foreground/80 mt-1 line-clamp-2 italic">&quot;{meal.why}&quot;</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-border/30">
                       <div className="flex flex-col items-center">
                          <span className="text-[10px] font-bold text-foreground">{meal.protein}g</span>
                          <span className="text-[8px] uppercase text-muted-foreground">Pro</span>
                       </div>
                       <div className="flex flex-col items-center">
                          <span className="text-[10px] font-bold text-foreground">{meal.carbs}g</span>
                          <span className="text-[8px] uppercase text-muted-foreground">Carb</span>
                       </div>
                       <div className="flex flex-col items-center">
                          <span className="text-[10px] font-bold text-foreground">{meal.fats}g</span>
                          <span className="text-[8px] uppercase text-muted-foreground">Fat</span>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {nutritionPlan.totalMacros && (
               <div className="bg-secondary/5 rounded-xl p-4 border border-border/50 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-2">
                     <Info className="w-4 h-4 text-primary" />
                     <span className="text-xs font-bold text-foreground lowercase first-letter:uppercase">Target Macros:</span>
                  </div>
                  <div className="flex items-center gap-8">
                     <div className="flex items-center gap-2">
                        <Drumstick className="w-3.5 h-3.5 text-orange-500" />
                        <span className="text-xs font-black text-foreground">{nutritionPlan.totalMacros.protein}g <span className="text-[10px] font-medium text-muted-foreground ml-0.5">Protein</span></span>
                     </div>
                     <div className="flex items-center gap-2">
                        <Wheat className="w-3.5 h-3.5 text-yellow-500" />
                        <span className="text-xs font-black text-foreground">{nutritionPlan.totalMacros.carbs}g <span className="text-[10px] font-medium text-muted-foreground ml-0.5">Carbs</span></span>
                     </div>
                     <div className="flex items-center gap-2">
                        <Droplet className="w-3.5 h-3.5 text-blue-500" />
                        <span className="text-xs font-black text-foreground">{nutritionPlan.totalMacros.fats}g <span className="text-[10px] font-medium text-muted-foreground ml-0.5">Fats</span></span>
                     </div>
                  </div>
               </div>
            )}
          </div>
        ) : (
          <div className="p-8 text-center border border-dashed border-border/50 rounded-xl">
             <p className="text-muted-foreground text-sm">We couldn&apos;t generate a nutrition plan at this moment. Please try again.</p>
          </div>
        )}
      </div>
    </div>
  );
}
