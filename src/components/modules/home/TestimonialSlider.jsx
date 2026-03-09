"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialSlider({ testimonials }) {
  // Duplicate tracks for infinite seamless loop
  const track = [...testimonials, ...testimonials];

  return (
    <div className="w-full overflow-hidden relative">
      {/* Shadow overlays for smooth entry/exit edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-linear-to-r from-secondary to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-linear-to-l from-secondary to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex w-max gap-6 px-6 py-1"
        animate={{ x: [0, "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 40,
        }}
        whileHover={{ animationPlayState: "paused" }}
      >
        {track.map((item, index) => (
          <Card
            key={index}
            variant="glass"
            hoverEffect={false}
            className="w-[320px] md:w-95 shrink-0 bg-background border border-border shadow-sm"
          >
            <CardContent className="p-6 md:p-8 flex flex-col h-full">
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-yellow-400 drop-shadow-sm"
                  />
                ))}
              </div>

              <p className="text-foreground/90 text-sm md:text-base leading-relaxed mb-8 grow">
                &quot;{item.feedback}&quot;
              </p>

              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                <div
                  className={`w-12 h-12 bg-linear-to-br ${item.gradient} rounded-full flex items-center justify-center shadow-md shrink-0`}
                >
                  <span className="text-white font-bold tracking-wide">
                    {item.initials}
                  </span>
                </div>
                <div>
                  <h4 className="text-foreground font-bold tracking-tight">
                    {item.name}
                  </h4>
                  <span className="text-primary text-xs md:text-sm font-semibold">
                    {item.result}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </div>
  );
}
