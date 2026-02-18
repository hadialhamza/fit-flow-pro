"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function GoalIntelligence() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-background to-secondary/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Progress Card – Modern Dashboard Style */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className={cn(
              "relative bg-secondary/70 backdrop-blur-xl border border-border/50 rounded-3xl p-8 md:p-10",
              "shadow-xl shadow-primary/5 overflow-hidden",
            )}
          >
            {/* Subtle background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

            <h4 className="text-2xl font-heading font-bold mb-8 text-foreground tracking-tight">
              Current Goal Progress
            </h4>

            {/* Circular Progress Ring + Percentage */}
            <motion.div
              className="relative mx-auto w-48 h-48 mb-8"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="hsl(var(--muted))"
                  strokeWidth="12"
                  className="opacity-30"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray="263.9"
                  initial={{ strokeDashoffset: 263.9 }}
                  whileInView={{ strokeDashoffset: 66 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true, amount: 0.3 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <motion.span
                  className="text-5xl font-extrabold text-primary"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  75%
                </motion.span>
                <span className="text-sm text-muted-foreground mt-1">
                  Completed
                </span>
              </div>
            </motion.div>

            <p className="text-center text-muted-foreground mb-8 text-lg font-medium">
              3 weeks remaining • On track!
            </p>

            <div className="grid grid-cols-2 gap-6">
              <motion.div
                className="bg-background/60 backdrop-blur-sm border border-border/50 p-5 rounded-2xl text-center hover:shadow-md hover:shadow-primary/10 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <p className="text-sm text-muted-foreground mb-1">
                  Target Weight
                </p>
                <p className="text-2xl font-bold text-foreground">70 kg</p>
              </motion.div>

              <motion.div
                className="bg-background/60 backdrop-blur-sm border border-border/50 p-5 rounded-2xl text-center hover:shadow-md hover:shadow-accent/10 transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <p className="text-sm text-muted-foreground mb-1">
                  Current Weight
                </p>
                <p className="text-2xl font-bold text-accent">74 kg</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Goal Intelligence System
            </h2>

            <p className="text-lg text-muted-foreground/90 leading-relaxed">
              Set powerful, deadline-driven goals. Get automatic milestone
              tracking, real-time progress insights, and smart recommendations
              that adapt to your performance.
            </p>

            <ul className="space-y-5">
              {[
                { text: "Milestone-based progress tracking", color: "primary" },
                {
                  text: "Real-time completion percentage & predictions",
                  color: "primary",
                },
                {
                  text: "Smart deadline countdown with alerts",
                  color: "primary",
                },
                {
                  text: "AI-powered performance recommendations",
                  color: "accent",
                },
              ].map((item, i) => (
                <motion.li
                  key={i}
                  className="flex items-center gap-4 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  whileHover={{ x: 10 }}
                >
                  <motion.span
                    className={cn(
                      "w-3 h-3 rounded-full transition-transform duration-300",
                      item.color === "primary" ? "bg-primary" : "bg-accent",
                    )}
                    whileHover={{ scale: 1.5 }}
                  />
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {item.text}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPlacement="right"
                className="mt-6"
              >
                Set Your First Goal
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
