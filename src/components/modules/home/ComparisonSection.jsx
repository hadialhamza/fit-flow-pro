"use client";

import { Check, X, Smartphone } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const COMPARISON_DATA = [
  {
    left: "Generic workout plans",
    right: "Personalized smart planning",
  },
  {
    left: "Manual tracking",
    right: "Smart auto-calculated metrics",
  },
  {
    left: "No nutrition insights",
    right: "Nutrition & meal planning",
  },
  {
    left: "No motivation system",
    right: "Streaks, badges & gamification",
  },
  {
    left: "Limited progress view",
    right: "Visual analytics dashboard",
  },
];

const ComparisonSection = () => {
  return (
    <section className="py-24 bg-background min-h-[70vh]">
      <Container>
        {/* Section Heading */}
        <SectionTitle
          title="Why FitFlowPro is Different"
          subtitle="A smarter way to plan, track, and transform your fitness journey."
          align="center"
        />

        {/* Comparison Card */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-2">
              {/* Traditional */}
              <div className="flex items-center gap-3 px-6 py-5 bg-secondary/40">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <h4 className="font-heading font-semibold text-foreground">
                  Traditional Fitness Apps
                </h4>
              </div>

              {/* FitFlowPro */}
              <div className="flex items-center gap-3 px-6 py-5 bg-primary/10">
                <Logo variant="icon" />
                <h4 className="font-heading font-semibold text-foreground">
                  FitFlow<span className="text-accent">Pro</span>
                </h4>
              </div>
            </div>

            {/* Rows */}
            <div>
              {COMPARISON_DATA.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    "grid grid-cols-2 items-center",
                    "border-t border-border",
                  )}
                >
                  {/* Left Column */}
                  <div className="flex items-center gap-3 px-6 py-5 bg-red-50/40 dark:bg-red-950/20">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white">
                      <X className="w-4 h-4" />
                    </span>
                    <span className="text-sm text-foreground">
                      {item.left}
                    </span>
                  </div>

                  {/* Right Column */}
                  <div className="flex items-center gap-3 px-6 py-5 bg-primary/5">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground">
                      <Check className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {item.right}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ComparisonSection;