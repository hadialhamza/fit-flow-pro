"use client";

import { useUser } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { Sparkles, ChevronRight } from "lucide-react";

export default function GoalCTASection({ onOpenModal }) {
  const { data: user } = useUser();
  if (!user || user.fitnessGoal) return null;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both delay-300">
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-sm p-6 sm:p-8">
        {/* Background glow orbs */}
        <div className="absolute -top-8 -right-8 w-48 h-48 bg-primary/10 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-purple-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles size={18} className="text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Next Step
              </span>
            </div>
            <h2 className="text-xl font-bold text-foreground leading-snug">
              Now set your fitness goal
            </h2>
            <p className="text-sm text-muted-foreground max-w-sm">
              You&apos;ve seen your metrics. Define a real target — let the
              system calculate your daily calorie blueprint.
            </p>
          </div>

          <Button onClick={onOpenModal} icon={<ChevronRight size={16} />}>
            <Sparkles size={16} />
            Set Your Fitness Goal
          </Button>
        </div>
      </div>
    </div>
  );
}
