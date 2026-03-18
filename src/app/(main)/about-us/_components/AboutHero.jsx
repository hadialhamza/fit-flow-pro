import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { ChevronDown } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center py-20 overflow-hidden bg-background">
      <DecorativeElements
        text="VISION"
        textClassName="lg:-right-32 -rotate-90 opacity-20"
        align={{ text: "right" }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column: Content */}
          <div className="space-y-8 order-2 lg:order-1 text-center lg:text-left">
            <SectionTitle
              tag="Our Mission"
              title="The Evolution of Personal Fitness"
              subtitle="FitFlow Pro is a smart health ecosystem designed to bridge the gap between effort and results. We synchronize your daily activity, nutrition, and lifestyle data with intelligent algorithms to help you achieve peak performance."
              align="left"
              className="max-w-2xl mx-auto lg:mx-0"
            />

            {/* Core Metrics Visual (Simplified for Hero) */}
            <ScrollAnimation
              direction="up"
              delay={0.4}
              className="flex justify-center lg:justify-start gap-8 pt-4"
            >
              <div className="flex flex-col">
                <span className="text-3xl font-black text-primary">BMI</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  Health Profiling
                </span>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-primary">BMR</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  Metabolism
                </span>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-black text-primary">TDEE</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  Daily Targets
                </span>
              </div>
            </ScrollAnimation>
          </div>

          {/* Right Column: Visual */}
          <ScrollAnimation
            direction="right"
            className="relative w-full flex items-center justify-center order-1 lg:order-2"
          >
            {/* Large Semi-Circle Background Element (Matching Home) */}
            <div className="absolute hidden lg:block right-1/4 top-1/2 -translate-y-1/2 lg:w-112.5 lg:h-112.5 bg-primary/10 rounded-r-full z-0 pointer-events-none"></div>

            <div className="relative z-10 w-full max-w-lg aspect-square drop-shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <Image
                src="/assets/page/about-page.svg"
                alt="FitFlow Pro Vision"
                fill
                className="object-contain"
                priority
              />
            </div>
          </ScrollAnimation>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 opacity-50">
        <span className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">
          Discover Our Story
        </span>
        <ChevronDown size={16} className="text-primary" />
      </div>
    </section>
  );
};

export default AboutHero;
