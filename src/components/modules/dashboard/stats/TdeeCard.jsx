"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Target } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TdeeCard({ tdee, className }) {
  return (
    <Card
      hoverEffect={true}
      padding="sm"
      className={cn(
        "h-full relative overflow-hidden group border-border/50",
        className,
      )}
    >
      <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 to-blue-500/5 opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
      <CardContent className="space-y-3 p-4 relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between">
          <span className="text-base font-bold tracking-wide text-muted-foreground uppercase">
            Daily Target
          </span>
          <div className="p-2 rounded-xl bg-linear-to-br from-cyan-500/20 to-blue-500/10 text-cyan-500 border border-cyan-500/20 shadow-xs backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <Target className="h-5 w-5" strokeWidth={2.5} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-baseline gap-1.5">
            <h3 className="text-3xl font-heading font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-cyan-500 to-blue-500">
              {tdee.toLocaleString()}
            </h3>
            <span className="text-muted-foreground font-medium">kcal/day</span>
          </div>
          <p className="text-xs text-muted-foreground font-medium">
            Maintenance calories based on activity
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
