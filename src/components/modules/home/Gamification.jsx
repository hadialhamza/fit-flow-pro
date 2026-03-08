import React from "react";
import { Medal, Flame, Timer, Flag, Trophy, Leaf, Lock } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { cn } from "@/lib/utils";

export default function Gamification() {
  const badges = [
    {
      id: 1,
      icon: Flame,
      label: "7 Day Streak",
      desc: "Workout 7 days in a row",
      active: true,
    },
    {
      id: 2,
      icon: Timer,
      label: "Speed Demon",
      desc: "Finish under 20 mins",
      active: true,
    },
    {
      id: 3,
      icon: Flag,
      label: "Peak Performer",
      desc: "Hit all weekly goals",
      active: true,
    },
    {
      id: 4,
      icon: Trophy,
      label: "Monthly Champ",
      desc: "Top 10% on leaderboard",
      active: true,
    },
    {
      id: 5,
      icon: Leaf,
      label: "Early Bird",
      desc: "Workout before 6 AM",
      active: true,
    },
    {
      id: 6,
      icon: Medal,
      label: "Ultra Runner",
      desc: "Run a total of 100km",
      active: false,
    },
  ];

  return (
    <section
      className="py-24 relative overflow-hidden bg-fixed bg-center bg-cover bg-no-repeat text-white"
      id="gamification"
      style={{
        backgroundImage:
          'url("https://res.cloudinary.com/djmfhatti/image/upload/v1773009471/gemification_1_jzrvmm.png")',
      }}
    >
      {/* Dark Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/70 z-0" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text & Weekly Challenge */}
          <div className="lg:col-span-5 space-y-8">
            <SectionTitle
              title={
                <>
                  Streaks & <span className="text-primary">Badges</span>
                </>
              }
              titleClassName="text-white"
              subtitleClassName="text-gray-300"
              subtitle="Stay motivated with our gamified ecosystem. Unlock exclusive digital collectibles as you hit your milestones."
              align="left"
              className="mb-0 w-full max-w-full"
            />

            <ScrollAnimation delay={0.2} direction="up">
              <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:border-primary/30 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-[0_0_15px_var(--color-primary)]">
                    <Medal
                      className="w-6 h-6 text-primary-foreground"
                      strokeWidth={2}
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">
                      Weekly Challenge
                    </h4>
                    <p className="text-sm text-gray-300">15km Run in 7 Days</p>
                  </div>
                </div>

                <div className="w-full bg-white/10 h-2.5 rounded-full mb-5 overflow-hidden relative border border-white/5">
                  {/* Progress Bar with glow effect */}
                  <div className="bg-primary h-full w-[65%] shadow-[0_0_15px_var(--color-primary)] absolute left-0 top-0 rounded-full"></div>
                </div>

                <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                  <span className="text-primary drop-shadow-sm">
                    9.75 km completed
                  </span>
                  <span className="text-gray-400">2 days left</span>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Right Column: Badges Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-5">
            {badges.map((badge, index) => (
              <ScrollAnimation
                key={badge.id}
                delay={0.1 * index}
                direction="up"
                className="h-full w-full"
              >
                <div
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer aspect-square",
                    badge.active
                      ? "bg-white/5 backdrop-blur-xl border-primary/30 hover:bg-white/10 hover:border-primary/50 shadow-sm"
                      : "bg-white/5 backdrop-blur-md border-white/10 opacity-60 grayscale hover:grayscale-0 hover:opacity-100",
                  )}
                >
                  {!badge.active && (
                    <div className="absolute top-2 right-2 text-white/50 p-1 rounded-full bg-white/10">
                      <Lock className="w-3 h-3" />
                    </div>
                  )}

                  {/* Visual Glow Effect for unlocked */}
                  {badge.active && (
                    <div className="absolute inset-0 bg-primary/10 blur-xl group-hover:bg-primary/20 transition-colors pointer-events-none" />
                  )}

                  <div
                    className={cn(
                      "w-14 h-14 rounded-full flex items-center justify-center mb-3 relative z-10 transition-transform duration-300 shadow-inner group-hover:scale-110",
                      badge.active
                        ? "bg-linear-to-br from-primary/30 to-white/10 text-primary border border-primary/30"
                        : "bg-white/10 text-white/50 border border-white/10",
                    )}
                  >
                    <badge.icon
                      className={cn(
                        "w-7 h-7",
                        badge.active ? "drop-shadow-sm" : "",
                      )}
                    />
                  </div>

                  <h4
                    className={cn(
                      "text-sm font-bold text-center mb-1 relative z-10",
                      badge.active ? "text-white" : "text-gray-400",
                    )}
                  >
                    {badge.label}
                  </h4>

                  <p className="text-[10px] text-center text-gray-400 font-medium leading-tight relative z-10">
                    {badge.desc}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
