"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import React from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

export default function CTA() {
  return (
    <section
      className="relative flex flex-col items-center justify-center px-8 py-20 md:py-32 text-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage:
          'url("https://res.cloudinary.com/djmfhatti/image/upload/v1773008539/cta-bg_tgs39s.png")',
      }}
    >
      {/* Light dark overlay to help text readability */}
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />

      <SectionTitle
        title="Ready to Take Control of Your Fitness?"
        subtitle="Join thousands of users who are training smarter, tracking better, and transforming faster with FitFlow Pro."
        titleClassName="text-white text-4xl md:text-5xl lg:text-6xl tracking-normal"
        subtitleClassName="mt-5 text-gray-300 md:text-lg font-medium leading-relaxed"
        align="center"
        className="relative z-10 mb-8 w-full max-w-full!"
      />

      <ScrollAnimation
        direction="up"
        delay={0.3}
        className="relative z-10 flex w-full justify-center"
      >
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
      </ScrollAnimation>
    </section>
  );
}
