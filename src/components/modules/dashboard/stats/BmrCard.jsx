"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BmrCard({ bmr, className }) {
  return (
    <Card
      hoverEffect={false}
      padding="sm"
      className={cn(
        "h-full relative overflow-hidden border-border/50",
        className,
      )}
    >
      <div className="absolute inset-0 bg-orange-500/5" />
      <CardContent className="space-y-3 p-4 relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase opacity-80">
            BMR
          </span>
          <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500 border border-orange-500/20">
            <Flame className="h-4 w-4 fill-orange-500/20" strokeWidth={2.5} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-baseline gap-1.5">
            <h3 className="text-2xl font-heading font-bold tracking-tight text-foreground">
              {bmr.toLocaleString()}
            </h3>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-tighter opacity-70">kcal</span>
          </div>
          <p className="text-[10px] text-muted-foreground font-medium leading-tight">
            Resting energy expenditure
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
