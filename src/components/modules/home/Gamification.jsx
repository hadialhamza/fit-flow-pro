import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Award, Trophy, Star, CheckCircle, Flame, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeInScroll from "@/components/ui/FadeInScroll";
import { cn } from "@/lib/utils";

export default function Gamification() {
  const cards = [
    {
      id: "badges",
      icon: Award,
      title: "Achievement Badges",
      desc: "Unlock special badges for milestones and consistent performance",
      gradient: "from-blue-500 to-cyan-500",
      shadow: "shadow-blue-500/20",
    },
    {
      id: "streak",
      icon: Flame,
      title: "Streak Counter",
      desc: "Build momentum with daily workout streaks",
      gradient: "from-orange-500 to-amber-500",
      shadow: "shadow-orange-500/20",
    },
    {
      id: "level",
      icon: Zap,
      title: "Level Progress",
      desc: "Advance through levels as you complete workouts",
      gradient: "from-purple-500 to-pink-500",
      shadow: "shadow-purple-500/20",
    },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden border-y border-border/50">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[3rem_3rem] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-[30%] left-[20%] w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[30%] right-[20%] w-96 h-96 bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <Container className="relative z-10">
        <FadeInScroll delay={0}>
          <SectionTitle
            tag="Gamification"
            title={
              <>
                Stay Motivated with{" "}
                <span className="text-primary">Gamification</span>
              </>
            }
            subtitle="Earn rewards, build streaks, and level up as you progress."
            align="center"
            className="mb-16"
          />
        </FadeInScroll>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {cards.map((card, index) => (
            <FadeInScroll
              key={card.id}
              delay={150 * (index + 1)}
              className="h-full"
            >
              <Card
                variant="glass"
                padding="md"
                hoverEffect={false}
                className="group h-full flex flex-col items-center justify-center relative overflow-hidden bg-card/60 border-border/50 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Subtle Hover Gradient Overlay */}
                <div
                  className={cn(
                    "absolute inset-0 bg-linear-to-br opacity-[0] group-hover:opacity-[0.05] transition-opacity duration-300 pointer-events-none",
                    card.gradient,
                  )}
                />

                {/* Inner highlight */}
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent opacity-60" />

                <CardContent className="relative z-10 flex flex-col items-center w-full p-2">
                  {/* Icon Block */}
                  <div className="relative mb-6">
                    <div
                      className={cn(
                        "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 bg-linear-to-br blur-xl pointer-events-none",
                        card.gradient,
                      )}
                    />
                    <div
                      className={cn(
                        "relative w-16 h-16 rounded-2xl flex items-center justify-center bg-linear-to-br border border-white/10 text-white shadow-sm transition-transform duration-300 group-hover:scale-110",
                        card.gradient,
                        card.shadow,
                      )}
                    >
                      <card.icon
                        className="w-8 h-8 drop-shadow-md"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-heading font-bold mb-3 text-center text-foreground tracking-tight group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-muted-foreground text-center text-sm md:text-base leading-relaxed mb-6">
                    {card.desc}
                  </p>

                  {/* Specifically customized bottom section per card */}
                  <div className="w-full mt-auto">
                    {card.id === "badges" && (
                      <div className="grid grid-cols-3 gap-3 w-full">
                        <div className="bg-background/80 rounded-xl p-3 border border-yellow-500/20 shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                          <Trophy className="w-6 h-6 text-yellow-500 drop-shadow-sm" />
                        </div>
                        <div className="bg-background/80 rounded-xl p-3 border border-blue-500/20 shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-3">
                          <Star className="w-6 h-6 text-blue-500 drop-shadow-sm" />
                        </div>
                        <div className="bg-background/80 rounded-xl p-3 border border-emerald-500/20 shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                          <CheckCircle className="w-6 h-6 text-emerald-500 drop-shadow-sm" />
                        </div>
                      </div>
                    )}

                    {card.id === "streak" && (
                      <div className="bg-background/80 rounded-2xl p-4 border border-border/50 shadow-sm text-center transition-transform duration-300 group-hover:scale-[1.03]">
                        <p className="text-6xl font-black bg-linear-to-br from-orange-400 to-amber-600 bg-clip-text text-transparent mb-1 drop-shadow-sm">
                          21
                        </p>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          consecutive days
                        </p>
                      </div>
                    )}

                    {card.id === "level" && (
                      <div className="bg-background/80 rounded-2xl p-5 border border-border/50 shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
                        <div className="flex justify-between items-center text-sm font-bold mb-3">
                          <span className="text-foreground">Level 8</span>
                          <span className="text-purple-500">
                            2,400 / 3,000 XP
                          </span>
                        </div>
                        <div className="w-full bg-secondary/80 rounded-full h-3 overflow-hidden border border-border/50 shadow-inner">
                          {/* CSS Width Animation on hover / static loaded state */}
                          <div className="bg-linear-to-r from-purple-500 to-pink-500 h-full rounded-full w-[80%] transition-all duration-1000 ease-out group-hover:w-[85%] relative">
                            {/* Inner glow */}
                            <div className="absolute inset-0 bg-white/20 w-full h-full rounded-full blur-[2px]" />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </FadeInScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
