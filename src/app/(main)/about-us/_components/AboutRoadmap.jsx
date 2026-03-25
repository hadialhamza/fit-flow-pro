import React from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { Timer, Zap, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const milestones = [
  {
    year: "2024",
    title: "Core Protocol & Profiling",
    description:
      "Engineered the foundational health profiling engine, allowing users to calculate BMI, BMR, and TDEE with scientific precision.",
    icon: Timer,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    year: "2025",
    title: "Intelligence & Performance",
    description:
      "Introduced the AI-driven Performance Lab and Goal Intelligence Engine for adaptive calorie and workout adjustments.",
    icon: Zap,
    gradient: "from-primary to-primary/80",
    reverse: true,
  },
  {
    year: "2026",
    title: "Ecosystem Expansion",
    description:
      "Launching advanced gamification streaks, achievement badges, and a decentralized trainer-client connectivity mesh.",
    icon: Target,
    gradient: "from-amber-500 to-orange-500",
  },
];

const AboutRoadmap = () => {
  return (
    <section className="py-24 bg-muted/50 relative overflow-hidden">
      <DecorativeElements
        text="PROGRESS"
        textClassName="lg:-right-40 -rotate-90 opacity-10"
        align={{ text: "right" }}
      />

      <Container className="relative z-10">
        <SectionTitle
          tag="Chronicle"
          title="System Evolution"
          subtitle="A roadmap of innovation, from base metrics to intelligent automation."
          align="center"
          className="mb-20"
        />

        <div className="space-y-12">
          {milestones.map((ms, idx) => {
            const Icon = ms.icon;
            return (
              <ScrollAnimation
                key={ms.year}
                direction={ms.reverse ? "right" : "left"}
                className="w-full"
              >
                <div
                  className={cn(
                    "flex flex-col md:flex-row items-center gap-10 md:gap-20 group",
                    ms.reverse && "md:flex-row-reverse",
                  )}
                >
                  <div className="w-full md:w-1/3 flex justify-center md:justify-end items-center">
                    <div
                      className={cn(
                        "w-32 h-32 rounded-[2.5rem] bg-linear-to-br flex flex-col items-center justify-center text-white shadow-xl transform group-hover:scale-110 transition-transform duration-500",
                        ms.gradient,
                      )}
                    >
                      <span className="text-4xl font-black">{ms.year}</span>
                      <Icon
                        className="w-6 h-6 mt-2 opacity-80"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>

                  <div
                    className={cn(
                      "w-full md:w-2/3 bg-background p-10 rounded-[2.5rem] border border-border/50 shadow-sm relative",
                    )}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={cn(
                          "w-10 h-10 rounded-xl bg-linear-to-br flex items-center justify-center text-white",
                          ms.gradient,
                        )}
                      >
                        <Icon size={20} />
                      </div>
                      <h3 className="text-2xl font-bold tracking-tight">
                        {ms.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {ms.description}
                    </p>

                    <span className="absolute top-4 right-8 font-black text-6xl text-muted/20 pointer-events-none select-none">
                      {idx + 1}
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

export default AboutRoadmap;
