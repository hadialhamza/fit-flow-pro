"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowDownNarrowWide } from "lucide-react";
import React from "react";
import FadeInScroll from "@/components/ui/FadeInScroll";

export default function CTA() {
  return (
    <div className="bg-primary/90 flex flex-col items-center justify-center px-8 py-16 md:py-24 text-center relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-linear-to-b from-black/0 via-black/5 to-black/20 pointer-events-none" />

      <FadeInScroll
        delay={0}
        className="relative z-10 w-full flex flex-col items-center"
      >
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 drop-shadow-sm">
          Ready to Take Control of Your Fitness?
        </h2>
      </FadeInScroll>

      <FadeInScroll
        delay={150}
        className="relative z-10 w-full flex flex-col items-center"
      >
        <p className="md:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
          Join thousands of users who are training smarter, tracking better, and
          transforming faster with FitFlow Pro.
        </p>
      </FadeInScroll>

      <FadeInScroll delay={300} className="relative z-10">
        <Link href="/register">
          <Button
            size="lg"
            icon={<ArrowDownNarrowWide className="w-6 h-6 -rotate-90" />}
            className="bg-accent text-accent-foreground text-lg font-bold hover:bg-accent/90"
          >
            Create Free Account
          </Button>
        </Link>
      </FadeInScroll>
    </div>
  );
}
