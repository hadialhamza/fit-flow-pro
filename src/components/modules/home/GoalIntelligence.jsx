"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button"; // তোমার Button component-এর path দাও (যেখানে রাখা আছে)
import { ArrowRight } from "lucide-react"; // optional icon

export default function GoalIntelligence() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Progress Card – Modern Dashboard Style */}
          <div
            className={cn(
              "relative bg-secondary/70 backdrop-blur-xl border border-border/50 rounded-3xl p-8 md:p-10",
              "shadow-xl shadow-primary/5 overflow-hidden",
              "animate-in fade-in slide-in-from-left-8 duration-700",
            )}
          >
            {/* Subtle background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

            <h4 className="text-2xl font-heading font-bold mb-8 text-foreground tracking-tight">
              Current Goal Progress
            </h4>

            {/* Circular Progress Ring + Percentage */}
            <div className="relative mx-auto w-48 h-48 mb-8">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="hsl(var(--muted))"
                  strokeWidth="12"
                  className="opacity-30"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray="263.9"
                  strokeDashoffset="66" // 75% complete
                  className="transition-all duration-1500 ease-out animate-in zoom-in"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-5xl font-extrabold text-primary">
                  75%
                </span>
                <span className="text-sm text-muted-foreground mt-1">
                  Completed
                </span>
              </div>
            </div>

            <p className="text-center text-muted-foreground mb-8 text-lg font-medium">
              3 weeks remaining • On track!
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-background/60 backdrop-blur-sm border border-border/50 p-5 rounded-2xl text-center hover:shadow-md hover:shadow-primary/10 transition-all duration-300">
                <p className="text-sm text-muted-foreground mb-1">
                  Target Weight
                </p>
                <p className="text-2xl font-bold text-foreground">70 kg</p>
              </div>

              <div className="bg-background/60 backdrop-blur-sm border border-border/50 p-5 rounded-2xl text-center hover:shadow-md hover:shadow-accent/10 transition-all duration-300">
                <p className="text-sm text-muted-foreground mb-1">
                  Current Weight
                </p>
                <p className="text-2xl font-bold text-accent">74 kg</p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <h2 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Goal Intelligence System
            </h2>

            <p className="text-lg text-muted-foreground/90 leading-relaxed">
              Set powerful, deadline-driven goals. Get automatic milestone
              tracking, real-time progress insights, and smart recommendations
              that adapt to your performance.
            </p>

            <ul className="space-y-5">
              {[
                { text: "Milestone-based progress tracking", color: "primary" },
                {
                  text: "Real-time completion percentage & predictions",
                  color: "primary",
                },
                {
                  text: "Smart deadline countdown with alerts",
                  color: "primary",
                },
                {
                  text: "AI-powered performance recommendations",
                  color: "accent",
                },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 group">
                  <span
                    className={cn(
                      "w-3 h-3 rounded-full transition-transform duration-300 group-hover:scale-125",
                      item.color === "primary" ? "bg-primary" : "bg-accent",
                    )}
                  />
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* তোমার custom Button ব্যবহার করা হলো */}
            <Button
              variant="primary"
              size="lg"
              icon={ArrowRight}
              iconPlacement="right"
              className="mt-6 animate-pulse-slow"
            >
              Set Your First Goal
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
