"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useAnimationFrame } from "motion/react";
import { Card } from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import { Star } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const testimonials = [
  {
    id: 1,
    name: "Sarah Kim",
    result: "Lost 15kg in 4 months",
    feedback:
      "FitFlow Pro completely changed how I approach fitness. The data insights helped me break through my plateau!",
    initials: "SK",
    gradient: "from-cyan-500 to-emerald-500",
  },
  {
    id: 2,
    name: "Marcus Peterson",
    result: "Built 8kg muscle",
    feedback:
      "The smart system takes all the guesswork out. I just follow the plan and track my progress. It works!",
    initials: "MP",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    result: "45-day streak",
    feedback:
      "Finally, a fitness app that understands me. The goal intelligence feature is incredible!",
    initials: "ER",
    gradient: "from-orange-500 to-pink-500",
  },
  {
    id: 4,
    name: "David Lee",
    result: "Improved stamina by 60%",
    feedback: "Tracking my workouts has never been easier.",
    initials: "DL",
    gradient: "from-indigo-500 to-cyan-500",
  },
  {
    id: 5,
    name: "Aisha Rahman",
    result: "Lost 10kg & gained confidence",
    feedback: "Feels like having a personal trainer in my pocket.",
    initials: "AR",
    gradient: "from-rose-500 to-red-500",
  },
];

export default function Testimonial() {

  const x = useMotionValue(0);
  const containerRef = useRef(null);
  const speed = 50;

  useAnimationFrame((t, delta) => {
    const moveBy = (delta / 1000) * speed;
    x.set(x.get() - moveBy);

    if (containerRef.current) {
      const width = containerRef.current.scrollWidth / 2;
      if (Math.abs(x.get()) >= width) x.set(0);
    }
  });

  const track = [...testimonials, ...testimonials];

  return (
    <Container>
      <section className="py-16 overflow-hidden">
        <SectionTitle
          tag="Testimonials"
          title="What Our Users Say?"
          subtitle="Real stories from people who transformed their fitness journey."
          align="center"
        />

        <div className="relative overflow-hidden">
          <motion.div
            ref={containerRef}
            style={{ x }}
            className="flex gap-8"
          >
            {track.map((item, index) => (
              <motion.div
                key={index}
                animate={{ y: [0, -10, 0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2,
                }}
              >
                <Card
                  className="min-w-[320px] bg-muted-foreground/10 backdrop-blur-xl border border-border p-6 rounded-2xl"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>

                  <p className="text-foreground mb-6 text-sm">
                    "{item.feedback}"
                  </p>

                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 bg-linear-to-br ${item.gradient} rounded-full flex items-center justify-center`}
                    >
                      <span className="text-white font-bold">{item.initials}</span>
                    </div>
                    <div>
                      <p className="text-foreground font-semibold">
                        {item.name}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {item.result}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Container>
  );
}