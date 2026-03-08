import { Activity, Award, BicepsFlexed, Dumbbell, HandFist, Target } from "lucide-react";
import React from "react";

export default function Hero() {

  const stats = [
    { icon: Dumbbell, label: "1000+ Exercises", color: "primary" },
    { icon: Target, label: "20+ Muscle Groups", color: "accent" },
    { icon: Award, label: "All Levels", color: "secondary" },
  ];

  const exercises = [
    { icon: BicepsFlexed, name: "Push-ups", bodyPart: "Chest", position: "top-0 left-0", delay: 0 },
    { icon: Dumbbell, name: "Squats", bodyPart: "Legs", position: "top-10 right-0", delay: 1 },
    { icon: HandFist, name: "Pull-ups", bodyPart: "Back", position: "bottom-30 left-15", delay: 2 },
    { icon: Activity, name: "Planks", bodyPart: "Core", position: "bottom-20 right-15", delay: 3 },
  ];

  return (
    <section className="bg-background pt-26 md:pt-32">
      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-8">
            <span className="text-foreground">Explore the</span>
            <br />
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              Ultimate Exercise
            </span>
            <br />
            <span className="text-foreground">Library</span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Discover workouts by muscle group, equipment, or difficulty and build the perfect routine.
          </p>

          {/* STATS */}
          <div className="flex flex-wrap gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              const colorClasses = {
                primary: "bg-primary/80",
                accent: "bg-accent/80",
                secondary: "bg-purple-500/80",
              };

              return (
                <div key={index} className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl shadow-xl ${colorClasses[stat.color]} flex items-center justify-center`}
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </div>

                  <span className="text-sm font-semibold text-foreground">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT CARDS */}
        <div className="relative h-[500px]">

          {/* Glow */}
          <div className="absolute inset-0 bg-linear-to-br from-primary/25 to-accent/25 blur-[100px] animate-pulse"></div>

          {/* Floating Cards */}
          <div className="relative h-full">
            {exercises.map((exercise, index) => (
              <div
                key={index}
                className={`absolute ${exercise.position} animate-float backdrop-blur-xl bg-secondary border-2 border-border rounded-xl shadow-xl p-4 w-48 hover:-translate-y-2 transition-all cursor-pointer`}
                style={{ animationDelay: `${exercise.delay}s` }}
              >
                <div className="h-32 bg-muted-foreground/6 rounded-lg mb-3 flex items-center justify-center">
                  <exercise.icon className="w-12 h-12 text-muted-foreground" />
                </div>

                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-foreground text-sm">
                    {exercise.name}
                  </h4>

                  <span className="text-xs px-2.5 py-1 bg-primary/10 border border-primary/40 rounded text-primary inline-block">
                    {exercise.bodyPart}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}