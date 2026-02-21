import React from "react";
import { Activity, Target, Apple, Brain, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeInScroll from "@/components/ui/FadeInScroll";
import { Card, CardContent } from "@/components/ui/Card";

export default function HealthEcosystem() {
  const features = [
    {
      icon: Activity,
      title: "Workout Engine",
      desc: "Track lifts, reps, intensity — watch your strength climb week after week.",
      gradient: "from-blue-500 to-cyan-500",
      shadow: "shadow-blue-500/20",
    },
    {
      icon: Target,
      title: "Goal Intelligence",
      desc: "Smart milestones, progress predictions and motivational checkpoints.",
      gradient: "from-primary to-primary/80",
      shadow: "shadow-primary/20",
    },
    {
      icon: Apple,
      title: "Nutrition Control",
      desc: "Calories, macros, hydration — all balanced and visualized daily.",
      gradient: "from-amber-500 to-orange-500",
      shadow: "shadow-orange-500/20",
    },
    {
      icon: Brain,
      title: "Lifestyle & Habits",
      desc: "Sleep quality, streak chains, habit insights — real discipline data.",
      gradient: "from-emerald-500 to-teal-500",
      shadow: "shadow-emerald-500/20",
    },
  ];

  return (
    <section className="py-24 bg-linear-to-b from-background via-background to-secondary/30 relative overflow-hidden">
      <Container className="relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <SectionTitle
            tag="Ecosystem"
            title={
              <>
                Your Complete <span className="text-primary">Health OS</span>
              </>
            }
            subtitle="One intelligent system that connects training, nutrition, recovery and mindset — so you finally get results that last."
            align="center"
          />
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((item, i) => (
            <FadeInScroll key={i} delay={i * 150} className="h-full group">
              <Card
                variant="glass"
                padding="lg"
                hoverEffect={false}
                className="h-full relative overflow-hidden bg-secondary/40 border-border/40 shadow-xl shadow-black/5 dark:shadow-black/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:bg-secondary/60 hover:border-primary/20 hover:-translate-y-2"
              >
                {/* Very subtle inner highlight */}
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent opacity-60" />

                {/* Subtle Hover Gradient Overlay */}
                <div
                  className={cn(
                    "absolute inset-0 bg-linear-to-br opacity-[0] group-hover:opacity-[0.05] transition-opacity duration-300 pointer-events-none",
                    item.gradient,
                  )}
                />

                <CardContent className="p-0 relative z-10">
                  {/* Icon container with enhanced gradient & glow */}
                  <div className="mb-6 relative inline-block">
                    {/* Glow ring on hover */}
                    <div
                      className={cn(
                        "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 bg-linear-to-br blur-xl pointer-events-none",
                        item.gradient,
                      )}
                    />
                    <div
                      className={cn(
                        "relative rounded-2xl p-4 inline-flex items-center justify-center bg-linear-to-br border border-white/10 text-white shadow-sm transition-transform duration-300 group-hover:scale-110",
                        item.gradient,
                        item.shadow,
                      )}
                    >
                      <item.icon
                        className="w-8 h-8 drop-shadow-md"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            </FadeInScroll>
          ))}
        </div>

        {/* How It Works Flow */}
        <FadeInScroll delay={500} className="mt-20 md:mt-28 text-center">
          <h4 className="text-2xl md:text-3xl font-heading font-bold mb-10 text-foreground tracking-tight">
            How Everything Connects
          </h4>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 flex-wrap px-4">
            {/* Left box - Data Input */}
            <div className="bg-secondary/80 backdrop-blur-sm border border-border/50 px-6 py-4 rounded-2xl text-base font-semibold text-muted-foreground shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md duration-300">
              Training + Nutrition
            </div>

            <ArrowRight className="hidden md:block w-6 h-6 text-primary/50 animate-pulse" />
            <ArrowRight className="block md:hidden w-6 h-6 text-primary/50 rotate-90 animate-pulse" />

            {/* Middle box - Intelligent Analytics */}
            <div className="bg-primary/10 border border-primary/20 px-6 py-4 rounded-2xl text-base font-bold text-primary shadow-md shadow-primary/5 transition-transform hover:-translate-y-1 hover:shadow-primary/10 duration-300">
              Intelligent Analytics
            </div>

            <ArrowRight className="hidden md:block w-6 h-6 text-primary/50 animate-pulse" />
            <ArrowRight className="block md:hidden w-6 h-6 text-primary/50 rotate-90 animate-pulse" />

            {/* Right Box - Results */}
            <div className="bg-linear-to-r from-primary to-accent border border-primary/20 px-8 py-5 rounded-2xl text-lg font-black tracking-wide text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-1 hover:scale-105 duration-300">
              Real Results
            </div>
          </div>

          <p className="mt-10 text-muted-foreground text-sm md:text-base max-w-2xl mx-auto font-medium opacity-80">
            Data flows in → gets analyzed in real-time → delivers personalized
            next steps
          </p>
        </FadeInScroll>
      </Container>
    </section>
  );
}
