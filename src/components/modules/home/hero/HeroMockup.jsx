"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Trophy } from "lucide-react";
import { SlideDailyActivity } from "./slides/SlideDailyActivity";
import { SlideRecovery } from "./slides/SlideRecovery";
import { SlideGoals } from "./slides/SlideGoals";

export default function HeroMockup() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000); // 4 seconds per slide
    return () => clearInterval(interval);
  }, []);

  const slideComponents = [SlideDailyActivity, SlideRecovery, SlideGoals];
  const CurrentComponent = slideComponents[currentSlide];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-3 duration-500 delay-100 fill-mode-both flex items-center justify-center lg:justify-end py-6 h-full">
      <div className="relative w-full max-w-105">
        <div className="animate-in zoom-in-95 fade-in duration-300 delay-700 fill-mode-both absolute -top-10 right-3 z-20 flex items-center gap-1.5 rounded-xl border border-accent/25 bg-background px-3 py-2 shadow-md text-sm font-semibold">
          <Flame className="w-4 h-4 text-accent" />
          <span className="text-accent">21 Day Streak</span>
        </div>

        <div className="animate-in zoom-in-95 fade-in duration-300 delay-700 fill-mode-both absolute -bottom-10 left-3 z-20 flex items-center gap-1.5 rounded-xl border border-primary/25 bg-background px-3 py-2 shadow-md text-sm font-semibold">
          <Trophy className="w-4 h-4 text-primary" />
          <span className="text-primary">Badge Unlocked!</span>
        </div>

        {/* Carousel Container */}
        <div className="w-full h-97.5 rounded-2xl border border-border bg-secondary/50 shadow-xl overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -30, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <CurrentComponent />
            </motion.div>
          </AnimatePresence>

          {/* Carousel Dots */}
          <div className="absolute bottom-1.5 left-0 right-0 flex justify-center gap-1.5 z-10">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? "w-4 bg-foreground/50" : "w-1.5 bg-foreground/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
