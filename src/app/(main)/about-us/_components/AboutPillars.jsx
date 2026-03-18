import React from "react";
import { Brain, Database, Trophy } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { cn } from "@/lib/utils";

const pillars = [
  {
    icon: Brain,
    title: "Goal Intelligence",
    description:
      "Our adaptive engine calculates your ideal calorie target and pace based on your unique goals and health limits, ensuring safe and sustainable results.",
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: Database,
    title: "Holistic Tracking",
    description:
      "Beyond just workouts, we track your entire lifestyle—from detailed meal logging and macronutrient splits to hydration and sleep quality counters.",
    highlight: true,
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: Trophy,
    title: "Dynamic Motivation",
    description:
      "Stay engaged with our custom gamification system. Earn points for every activity, maintain daily streaks, and unlock elite achievement badges.",
    gradient: "from-amber-500/20 to-orange-500/20",
  },
];

const AboutPillars = () => {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <DecorativeElements
        text="VALUES"
        textClassName="lg:-left-40 -rotate-90 opacity-10"
        align={{ text: "left" }}
      />

      <Container className="relative z-10">
        <SectionTitle
          tag="The Foundation"
          title="Our Core Philosophy"
          subtitle="Built on the intersection of data science and habit engineering."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollAnimation
                key={pillar.title}
                direction="up"
                delay={idx * 0.1}
                className="h-full"
              >
                <div
                  className={cn(
                    "relative p-10 rounded-[2.5rem] border transition-all duration-500 h-full group overflow-hidden",
                    pillar.highlight
                      ? "bg-background border-primary shadow-xl shadow-primary/5 scale-105 z-10"
                      : "bg-background border-border hover:border-primary/50",
                  )}
                >
                  {/* Decorative Gradient Background */}
                  <div
                    className={cn(
                      "absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                      pillar.gradient,
                    )}
                  />

                  <div className="relative z-10">
                    <div
                      className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
                        pillar.highlight
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                          : "bg-primary/10 text-primary",
                      )}
                    >
                      <Icon size={32} strokeWidth={2.5} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p
                      className={cn(
                        "leading-relaxed text-base",
                        pillar.highlight
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground transition-colors",
                      )}
                    >
                      {pillar.description}
                    </p>
                  </div>

                  {/* Icon Feature Pill Style (Matching Home Step Card) */}
                  <div className="mt-8 pt-8 border-t border-border/50 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                      Systems Protocol Active
                    </span>
                  </div>
                </div>
              </ScrollAnimation>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default AboutPillars;
