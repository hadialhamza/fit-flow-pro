"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import React from "react";
import FadeInScroll from "@/components/ui/FadeInScroll";

export default function CTA() {
  return (
    <section 
      className="relative flex flex-col items-center justify-center px-8 py-20 md:py-32 text-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: 'url("https://res.cloudinary.com/djmfhatti/image/upload/v1773008539/cta-bg_tgs39s.png")'
      }}
    >
      {/* Light dark overlay to help text readability */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />

      <FadeInScroll
        delay={0}
        className="relative z-10 w-full flex flex-col items-center"
      >
        <h2 className="text-4xl md:text-6xl font-heading font-black text-white mb-6 tracking-tight drop-shadow-md">
          Ready to Take Control of Your Fitness?
        </h2>
      </FadeInScroll>

      <FadeInScroll
        delay={150}
        className="relative z-10 w-full flex flex-col items-center"
      >
        <p className="md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-medium leading-relaxed drop-shadow-sm">
          Join thousands of users who are training smarter, tracking better, and
          transforming faster with FitFlow Pro.
        </p>
      </FadeInScroll>

      <FadeInScroll delay={300} className="relative z-10 mt-4">
        <Link href="/register">
          <Button
            size="lg"
            icon={<ArrowRight className="w-5 h-5 ml-2" />}
            iconPlacement="right"
            className="text-lg font-bold px-8 h-14"
          >
            Create Free Account
          </Button>
        </Link>
      </FadeInScroll>
    </section>
  );
}
