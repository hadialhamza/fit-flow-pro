"use client";

import { motion } from "motion/react";
import { Target, Dumbbell, TrendingUp } from "lucide-react";

export const SlideGoals = () => (
  <div className="flex flex-col h-full bg-background/50">
    <div className="bg-linear-to-r from-accent to-orange-500 px-5 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <p className="text-white font-semibold text-sm">Goal Tracking</p>
          <p className="text-white/70 text-xs">Hypertrophy Phase</p>
        </div>
      </div>
      <div className="bg-white/20 px-2 py-1 rounded text-xs text-white font-bold">
        On Track
      </div>
    </div>

    <div className="px-5 pt-5 pb-3 flex-1 flex flex-col gap-4">
      <div className="bg-secondary/40 p-3 rounded-xl border border-border">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold">Muscle Gain</span>
          </div>
          <span className="text-xs font-bold text-accent">+2.4 kg</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "65%" }}
            className="h-full bg-accent"
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      <div className="bg-secondary/40 p-3 rounded-xl border border-border">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Volume Progression</span>
          </div>
          <span className="text-xs font-bold text-primary">+12%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "85%" }}
            className="h-full bg-primary"
            transition={{ duration: 1, delay: 0.2 }}
          />
        </div>
      </div>
    </div>
    <div className="px-5 pb-5 mt-auto">
      <button className="w-full py-2.5 rounded-xl border-2 border-dashed border-accent text-accent font-bold text-sm tracking-wide hover:bg-accent/10 transition-colors">
        View Detail Analysis
      </button>
    </div>
  </div>
);
