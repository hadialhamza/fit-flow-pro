import React from "react";
import { Brain, Activity, Target, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeInScroll from "@/components/ui/FadeInScroll";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const frameworkSteps = [
  {
    id: 1,
    title: "Assess",
    description:
      "We analyze your biometrics, goals, and lifestyle to create a complete fitness profile.",
    icon: Activity,
    gradient: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20",
  },
  {
    id: 2,
    title: "Plan",
    description:
      "Our AI generates a custom workout and nutrition plan tailored to your unique data.",
    icon: Brain,
    gradient: "from-primary to-primary/80",
    shadow: "shadow-primary/20",
  },
  {
    id: 3,
    title: "Execute",
    description:
      "Follow your plan with real-time guidance, ensuring perfect form and intensity.",
    icon: Zap,
    gradient: "from-amber-500 to-orange-500",
    shadow: "shadow-orange-500/20",
  },
  {
    id: 4,
    title: "Optimize",
    description:
      "We track your progress and automatically adjust your plan for continuous improvement.",
    icon: Target,
    gradient: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
  },
];

const SmartSystemFramework = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Premium Background Decor */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[3rem_3rem] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <SectionTitle
          tag="Our Methodology"
          title={
            <>
              The Smart <span className="text-primary">System</span> Framework
            </>
          }
          subtitle="A science-backed, four-step process designed to guarantee results by adapting to your body's needs in real-time."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative mt-16 lg:mt-20">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-0.5 bg-linear-to-r from-transparent via-border to-transparent z-0" />

          {frameworkSteps.map((step, index) => (
            <FadeInScroll
              key={step.id}
              delay={index * 150}
              className="relative group h-full pt-5"
            >
              {/* Floating Number Badge outside the card for pop out effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-background border border-border/50 flex items-center justify-center font-heading font-black text-lg text-muted-foreground shadow-sm group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-300 z-20">
                {step.id}
              </div>

              <Card
                variant="glass"
                padding="none"
                hoverEffect={false}
                className="h-full border-border/50 rounded-3xl bg-card transition-transform duration-300 relative shadow-sm hover:shadow-lg hover:-translate-y-1"
              >
                {/* Dynamic Gradient Background Overlay */}
                <div
                  className={cn(
                    "absolute inset-0 bg-linear-to-br opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-300 pointer-events-none",
                    step.gradient,
                  )}
                />

                <CardContent className="flex flex-col items-center text-center p-6 pt-10 h-full relative z-10">
                  {/* Modern Icon Badge */}
                  <div className="relative mb-6">
                    <div
                      className={cn(
                        "relative w-16 h-16 rounded-2xl flex items-center justify-center bg-linear-to-br border border-white/10 shadow-sm text-white transition-transform duration-300 group-hover:scale-105",
                        step.gradient,
                        step.shadow,
                      )}
                    >
                      <step.icon
                        className="w-8 h-8 drop-shadow-md"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </FadeInScroll>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SmartSystemFramework;
