"use client";

import React from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const BARS = [60, 72, 68, 80, 78, 85, 90];

const AnalyticsPreview = ({ onLockedClick }) => {
  return (
    <section className="py-20 bg-secondary/20">
      {/* Heading */}
      <div className="text-center mb-10">
        <h3 className="text-2xl font-heading font-bold mb-2">
          Know what’s working
        </h3>
        <p className="text-muted-foreground">
          Track calories burned, workouts completed, and weekly trends.
        </p>
      </div>

      <Card className="max-w-4xl mx-auto p-6 md:p-8">
        {/* Chart */}
        <div className="flex items-end gap-3 h-40 mb-8">
          {BARS.map((value, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${value}%` }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="flex-1 rounded-md bg-primary/70"
            />
          ))}
        </div>

        {/* Label */}
        <p className="text-sm text-muted-foreground mb-6">
          Calories Burned <span className="italic">(Demo Data)</span>
        </p>

        {/* CTA */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={onLockedClick}
            className="px-10"
          >
            Unlock Full Analytics
          </Button>
        </div>
      </Card>
    </section>
  );
};

export default AnalyticsPreview;