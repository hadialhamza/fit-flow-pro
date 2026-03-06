import React from "react";
import { Users, Dumbbell, Trophy, Activity, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { cn } from "@/lib/utils";

const statsData = [
  {
    id: 1,
    value: "15k+",
    label: "Active Members",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20",
    trend: "+12% this month",
  },
  {
    id: 2,
    value: "500+",
    label: "Workout Plans",
    icon: Dumbbell,
    color: "from-primary to-primary/80",
    shadow: "shadow-primary/20",
    trend: "Updated weekly",
  },
  {
    id: 3,
    value: "50+",
    label: "Expert Trainers",
    icon: Activity,
    color: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
    trend: "Certified pros",
  },
  {
    id: 4,
    value: "98%",
    label: "Success Rate",
    icon: Trophy,
    color: "from-orange-500 to-amber-500",
    shadow: "shadow-orange-500/20",
    trend: "Based on reviews",
  },
];

const StatsSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden border-y border-border/50">
      <Container className="relative z-10">
        <SectionTitle
          tag="Our Impact"
          title={
            <>
              <span className="text-primary">Numbers that</span>{" "}
              <span className="text-accent">Speak</span>
            </>
          }
          subtitle="Join thousands of users transforming their lives with our intelligent fitness ecosystem."
          align="center"
          className="mx-auto mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <ScrollAnimation
              key={stat.id}
              delay={index * 0.15}
              className="group h-full"
            >
              <div className="h-full border border-border/50 rounded-3xl bg-card overflow-hidden transition-transform duration-300 relative shadow-sm hover:shadow-md hover:-translate-y-1">
                {/* Dynamic Gradient Background Overlay */}
                <div
                  className={cn(
                    "absolute inset-0 bg-linear-to-br opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-300 pointer-events-none",
                    stat.color,
                  )}
                />

                <div className="flex flex-col items-center text-center p-6 h-full relative z-10">
                  {/* Modern Icon Badge */}
                  <div className="relative mb-6">
                    <div
                      className={cn(
                        "relative w-14 h-14 rounded-2xl flex items-center justify-center bg-linear-to-br border border-white/10 shadow-sm text-white transition-transform duration-300 group-hover:scale-105",
                        stat.color,
                        stat.shadow,
                      )}
                    >
                      <stat.icon
                        className="w-7 h-7 drop-shadow-md"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>

                  {/* Values */}
                  <h3 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-foreground mb-1">
                    {stat.value}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground font-semibold mb-6">
                    {stat.label}
                  </p>

                  {/* Trend pill */}
                  <div className="mt-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80 text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-[color,background-color,border-color] duration-300 text-xs font-bold border border-border/50 group-hover:border-primary/20">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    {stat.trend}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default StatsSection;
