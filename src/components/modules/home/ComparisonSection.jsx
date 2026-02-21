import React from "react";
import { Check, X, Smartphone } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Logo from "@/components/ui/Logo";
import FadeInScroll from "@/components/ui/FadeInScroll";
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

export default function ComparisonSection() {
  return (
    <section className="py-24 bg-background min-h-[70vh]">
      <Container>
        {/* Section Heading */}
        <FadeInScroll delay={0}>
          <SectionTitle
            tag="Comparison"
            title={
              <>
                Why <span className="text-primary">FitFlow Pro</span> is
                Different
              </>
            }
            subtitle="A smarter way to plan, track, and transform your fitness journey."
            align="center"
          />
        </FadeInScroll>

        {/* Comparison Card */}
        <FadeInScroll delay={200} className="mt-14 max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl border border-border shadow-xl shadow-black/5 dark:shadow-black/20 bg-card">
            {/* Header */}
            <div className="grid grid-cols-2">
              {/* Traditional */}
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 px-6 py-6 bg-secondary/60 transition-colors duration-300 hover:bg-secondary/80 border-b border-border text-center md:text-left">
                <Smartphone className="w-6 h-6 text-muted-foreground" />
                <h4 className="font-heading font-semibold text-foreground md:text-lg">
                  Traditional Apps
                </h4>
              </div>

              {/* FitFlowPro */}
              <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 px-6 py-6 bg-primary/10 transition-colors duration-300 hover:bg-primary/20 border-b border-primary/20 text-center md:text-left">
                <Logo variant="icon" />
                <h4 className="font-heading font-bold text-foreground md:text-lg">
                  FitFlow<span className="text-accent">Pro</span>
                </h4>
              </div>
            </div>

            {/* Rows */}
            <div className="flex flex-col">
              {COMPARISON_DATA.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    "grid grid-cols-2 items-stretch border-b border-border/50 last:border-0",
                  )}
                >
                  {/* Left Column (Traditional - Red/Negative) */}
                  <div className="group flex items-center gap-3 px-4 md:px-6 py-5 bg-red-500/5 dark:bg-red-950/20 transition-all duration-300 hover:bg-red-500/10 dark:hover:bg-red-900/40 relative z-0 hover:z-10 hover:shadow-md hover:-translate-y-0.5">
                    <span className="flex shrink-0 items-center justify-center w-6 h-6 rounded-full bg-red-500/20 text-red-600 dark:text-red-400 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                      <X className="w-4 h-4" />
                    </span>
                    <span className="text-sm md:text-base text-foreground/80 leading-tight">
                      {item.left}
                    </span>
                  </div>

                  {/* Right Column (FitFlowPro - Emerald/Positive) */}
                  <div className="group flex items-center gap-3 px-4 md:px-6 py-5 bg-primary/5 transition-all duration-300 hover:bg-primary/15 border-l border-primary/20 relative z-0 hover:z-10 hover:shadow-md hover:-translate-y-0.5">
                    <span className="flex shrink-0 items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground shadow-sm shadow-primary/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Check className="w-4 h-4" />
                    </span>
                    <span className="text-sm md:text-base font-medium text-foreground leading-tight">
                      {item.right}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeInScroll>
      </Container>
    </section>
  );
}
