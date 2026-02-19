"use client";

import { Activity, Target, Apple, Brain } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import SectionTitle from "@/components/ui/SectionTitle";

export default function HealthEcosystem() {
  const features = [
    {
      icon: <Activity className="w-10 h-10" />,
      title: "Workout Engine",
      desc: "Track lifts, reps, intensity — watch your strength climb week after week.",
    },
    {
      icon: <Target className="w-10 h-10" />,
      title: "Goal Intelligence",
      desc: "Smart milestones, progress predictions and motivational checkpoints.",
    },
    {
      icon: <Apple className="w-10 h-10" />,
      title: "Nutrition Control",
      desc: "Calories, macros, hydration — all balanced and visualized daily.",
    },
    {
      icon: <Brain className="w-10 h-10" />,
      title: "Lifestyle & Habits",
      desc: "Sleep quality, streak chains, habit insights — real discipline data.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background via-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <SectionTitle
            title="Your Complete Health OS"
            subtitle="One intelligent system that connects training, nutrition, recovery and mindset — so you finally get results that last."
            align="center"
          />
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -10 }}
              className={cn(
                "group relative",
                // Core glassmorphism + theme blend
                "bg-gradient-to-br from-secondary/80 via-secondary/60 to-primary/5",
                "backdrop-blur-xl border border-border/40 rounded-2xl p-7 md:p-8",
                "shadow-xl shadow-black/5 dark:shadow-black/30",
                "overflow-hidden transition-all duration-500 ease-out",
                // Hover magic
                "hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30",
              )}
            >
              {/* Icon container with enhanced gradient & glow */}
              <div className="mb-6 relative">
                <motion.div
                  className="
            rounded-2xl p-5 inline-block
            bg-gradient-to-br from-primary/15 via-accent/10 to-transparent
            backdrop-blur-md border border-primary/20
            transition-all duration-400 group-hover:shadow-lg group-hover:shadow-primary/30
          "
                  whileHover={{ scale: 1.1, rotate: 6 }}
                >
                  <div className="text-primary text-opacity-90 transition-colors duration-300 group-hover:text-accent">
                    {item.icon}
                  </div>
                </motion.div>
                {/* subtle glow ring on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 bg-gradient-to-br from-primary/20 to-accent/10 blur-xl pointer-events-none" />
              </div>

              <h3 className="text-2xl font-heading font-bold mb-3 text-foreground/95 group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              <p className="text-muted-foreground/90 leading-relaxed text-base group-hover:text-muted-foreground transition-colors">
                {item.desc}
              </p>

              {/* Shine / gradient overlay on hover for premium feel */}
              <div
                className="
        absolute inset-0 rounded-2xl pointer-events-none 
        opacity-0 group-hover:opacity-100 transition-opacity duration-700 
        bg-gradient-to-br from-transparent via-white/8 to-transparent
      "
              />

              {/* Very subtle inner highlight */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-60" />
            </motion.div>
          ))}
        </div>

        {/* How It Works Flow */}
        <motion.div
          className="mt-20 md:mt-28 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h4 className="text-3xl md:text-4xl font-heading font-semibold mb-10 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent inline-block">
            How Everything Connects
          </h4>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 flex-wrap px-4">
            {/* Left box - Training + Nutrition + Recovery */}
            <motion.div
              className="
        bg-gradient-to-br from-secondary via-secondary to-emerald-950/30 
        border border-emerald-800/30 
        px-7 py-5 rounded-xl 
        text-lg font-medium text-foreground/95 
        shadow-md shadow-emerald-950/10 animate-pulse-slow
      "
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              Training + Nutrition + Recovery
            </motion.div>

            <motion.span
              className="hidden md:inline text-4xl font-black text-primary/70"
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>

            {/* Middle box - Intelligent Analytics */}
            <motion.div
              className="
        bg-gradient-to-br from-emerald-900/20 via-emerald-800/10 to-accent/10 
        border border-emerald-700/40 
        px-7 py-5 rounded-xl 
        text-lg font-medium text-primary/95 
        shadow-lg shadow-primary/20 animate-pulse-slow
      "
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              Intelligent Analytics
            </motion.div>

            <motion.span
              className="hidden md:inline text-4xl font-black text-primary/70"
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            >
              →
            </motion.span>

            <motion.div
              className="
        bg-gradient-to-r from-primary via-emerald-600 to-accent 
        px-8 py-6 rounded-2xl 
        text-xl font-bold text-primary-foreground 
        shadow-xl shadow-primary/30 
        border border-accent/30 animate-pulse-slow
      "
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{
                scale: 1.1,
                boxShadow: "0 0 40px rgba(16, 185, 129, 0.6)",
              }}
            >
              Real Results
            </motion.div>
          </div>

          <motion.p
            className="mt-10 text-muted-foreground/90 text-base md:text-lg max-w-2xl mx-auto font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            Data flows in → gets analyzed in real-time → delivers personalized
            next steps
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
