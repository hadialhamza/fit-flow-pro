"use client";

import { Check, X, Smartphone } from "lucide-react";
import { motion } from "motion/react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const COMPARISON_DATA = [
  {
    left: "Generic workout plans",
    right: "Personalized smart planning",
  },
  {
    left: "Manual tracking",
    right: "Smart auto-calculated metrics",
  },
  {
    left: "No nutrition insights",
    right: "Nutrition & meal planning",
  },
  {
    left: "No motivation system",
    right: "Streaks, badges & gamification",
  },
  {
    left: "Limited progress view",
    right: "Visual analytics dashboard",
  },
];

const ComparisonSection = () => {
  return (
    <section className="py-24 bg-background min-h-[70vh]">
      <Container>
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionTitle
            title="Why FitFlowPro is Different"
            subtitle="A smarter way to plan, track, and transform your fitness journey."
            align="center"
          />
        </motion.div>

        {/* Comparison Card */}
        <motion.div
          className="mt-14 max-w-5xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            {/* Header */}
            <div className="grid grid-cols-2">
              {/* Traditional */}
              <motion.div
                className="flex items-center gap-3 px-6 py-5 bg-secondary/40"
                whileHover={{ backgroundColor: "rgba(148, 163, 184, 0.3)" }}
              >
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <h4 className="font-heading font-semibold text-foreground">
                  Traditional Fitness Apps
                </h4>
              </motion.div>

              {/* FitFlowPro */}
              <motion.div
                className="flex items-center gap-3 px-6 py-5 bg-primary/10"
                whileHover={{ backgroundColor: "rgba(16, 185, 129, 0.15)" }}
              >
                <Logo variant="icon" />
                <h4 className="font-heading font-semibold text-foreground">
                  FitFlow<span className="text-accent">Pro</span>
                </h4>
              </motion.div>
            </div>

            {/* Rows */}
            <div>
              {COMPARISON_DATA.map((item, index) => (
                <motion.div
                  key={index}
                  className={cn(
                    "grid grid-cols-2 items-center",
                    "border-t border-border",
                  )}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.5 }}
                >
                  {/* Left Column */}
                  <motion.div
                    className="flex items-center gap-3 px-6 py-5 bg-red-50/40 dark:bg-red-950/20"
                    whileHover={{ backgroundColor: "rgba(248, 113, 113, 0.1)" }}
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-500 text-white">
                      <X className="w-4 h-4" />
                    </span>
                    <span className="text-sm text-foreground">{item.left}</span>
                  </motion.div>

                  {/* Right Column */}
                  <motion.div
                    className="flex items-center gap-3 px-6 py-5 bg-primary/5"
                    whileHover={{ backgroundColor: "rgba(16, 185, 129, 0.1)" }}
                  >
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground">
                      <Check className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {item.right}
                    </span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default ComparisonSection;
