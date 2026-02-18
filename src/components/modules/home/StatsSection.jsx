"use client";

import React from "react";
import { motion } from "motion/react";
import { Users, Dumbbell, Trophy, Activity } from "lucide-react";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const statsData = [
  {
    id: 1,
    value: "15k+",
    label: "Active Members",
    icon: Users,
    color: "text-blue-500",
  },
  {
    id: 2,
    value: "500+",
    label: "Workout Plans",
    icon: Dumbbell,
    color: "text-primary",
  },
  {
    id: 3,
    value: "50+",
    label: "Expert Trainers",
    icon: Activity,
    color: "text-green-500",
  },
  {
    id: 4,
    value: "98%",
    label: "Success Rate",
    icon: Trophy,
    color: "text-yellow-500",
  },
];

const StatsSection = () => {
  return (
    <section className="py-12 bg-card border-y border-border relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02] bg-[size:2rem_2rem] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              className="flex flex-col items-center justify-center text-center p-4 group"
            >
              {/* Icon with Ring Effect */}
              <div className="relative mb-4">
                <div className={cn(
                  "absolute inset-0 rounded-full opacity-20 blur-md transition-all duration-300 group-hover:opacity-40",
                  stat.color.replace("text-", "bg-")
                )} />
                <div className="relative w-12 h-12 rounded-full bg-background border flex items-center justify-center shadow-sm">
                  <stat.icon className={cn("w-6 h-6", stat.color)} />
                </div>
              </div>

              {/* Value */}
              <h3 className="text-3xl md:text-4xl font-heading font-bold tracking-tight text-foreground mb-1">
                {stat.value}
              </h3>

              {/* Label */}
              <p className="text-sm md:text-base text-muted-foreground font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default StatsSection;
