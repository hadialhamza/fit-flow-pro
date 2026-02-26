"use client";

import React from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const StreakPreview = ({ onLockedClick }) => {
  return (
    <section className="py-20">
      {/* Heading */}
      <div className="text-center mb-10">
        <h3 className="text-2xl font-heading font-bold mb-2">
          Build streaks. Don’t break them.
        </h3>
        <p className="text-muted-foreground">
          Consistency beats motivation — every time.
        </p>
      </div>

      <Card className="max-w-3xl mx-auto p-8 text-center relative overflow-hidden">
        {/* Glow */}
        <div className="absolute inset-0 bg-primary/5 blur-3xl pointer-events-none" />

        {/* Streak Badge */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <div className="mx-auto w-28 h-28 rounded-full bg-linear-to-br from-orange-400 to-accent flex items-center justify-center shadow-xl shadow-orange-500/30">
            <span className="text-4xl font-extrabold text-white">🔥</span>
          </div>

          <h4 className="mt-6 text-3xl font-bold text-foreground">
            5 Day Streak
          </h4>

          <p className="mt-2 text-muted-foreground">
            Most users quit when they lose momentum.  
            <br />
            Streaks help you stay in the game.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-8"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          <Button
            size="lg"
            onClick={onLockedClick}
            className="px-10"
          >
            Protect your streak
          </Button>
        </motion.div>
      </Card>
    </section>
  );
};

export default StreakPreview;