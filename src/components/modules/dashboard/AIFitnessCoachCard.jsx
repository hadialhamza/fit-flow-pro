"use client";

import { useState, useEffect, useCallback } from "react";
import axiosInstance from "@/lib/axios";
import { Bot, Sparkles, RefreshCcw } from "lucide-react";

export default function AIFitnessCoachCard({ user }) {
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(true);

  const bmi = user?.calculatedMetrics?.bmi;
  const tdee = user?.calculatedMetrics?.tdee;

  const fetchAISuggestion = useCallback(async (force = false) => {
    if (!bmi || !tdee) return;

    const today = new Date().toLocaleDateString("en-US");
    const cacheKey = `ai_tip_${user?._id}_${today}`;

    if (!force) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setSuggestion(cached);
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post("/ai/suggest", {
        bmi: bmi,
        tdee: tdee,
        goal: user?.goalType || user?.fitnessGoal?.goalType || (typeof user?.fitnessGoal === 'string' ? user?.fitnessGoal : ""), 
        age: user?.age,
        gender: user?.gender,
      });

      if (response.data?.success) {
        const newTip = response.data.data;
        setSuggestion(newTip);
        localStorage.setItem(cacheKey, newTip);
      }
    } catch (error) {
      console.error("Failed to fetch AI suggestion:", error);
      setSuggestion("Consistency is key. Focus on a balanced diet, adequate hydration, and daily movement to reach your goals faster.");
    } finally {
      setLoading(false);
    }
  }, [bmi, tdee, user]);

  useEffect(() => {
    fetchAISuggestion();
  }, [fetchAISuggestion]);

  if (!bmi || !tdee) return null;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-300">
      <div className="relative overflow-hidden rounded-2xl border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm p-6 sm:p-8">
        {/* Glow Effects */}
        <div className="absolute -top-8 -right-8 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-purple-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                <Bot size={20} />
              </div>
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                Your AI Coach
                <Sparkles size={16} className="text-yellow-500" />
              </h2>
            </div>
            
            <button 
              onClick={() => fetchAISuggestion(true)}
              disabled={loading}
              className="p-2 rounded-full hover:bg-white/5 transition text-muted-foreground hover:text-foreground disabled:opacity-50"
              title="Get a new tip"
            >
              <RefreshCcw size={16} className={loading ? "animate-spin" : ""} />
            </button>
          </div>

          <div className="space-y-3">
            {loading ? (
              <div className="space-y-2 py-2">
                <div className="h-4 bg-muted/50 rounded-md animate-pulse w-full"></div>
                <div className="h-4 bg-muted/50 rounded-md animate-pulse w-5/6"></div>
                <div className="h-4 bg-muted/50 rounded-md animate-pulse w-4/6"></div>
              </div>
            ) : (
              <div className="text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {suggestion}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
