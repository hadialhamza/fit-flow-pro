import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { Check } from "lucide-react";

const impactPoints = [
  "Comprehensive Health Profiling",
  "Smart Adaptive Goal Intelligence",
  "Live Performance Monitoring Hub",
  "Engaging Gamification Ecosystem",
  "Tailored Nutrition & Macro Planning",
];

const AboutImpact = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <DecorativeElements
        text="IMPACT"
        textClassName="lg:-right-32 -rotate-90 opacity-10"
        align={{ text: "right" }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left Column: Visual */}
          <ScrollAnimation direction="left" className="relative">
            {/* Background Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 rounded-full blur-[80px] bg-primary/10 transition-all duration-700"></div>

            <div className="relative w-full aspect-square max-w-lg mx-auto drop-shadow-2xl group">
              <Image
                src="/assets/svg/feature2.svg"
                alt="Digital Health Impact"
                fill
                className="object-contain transform group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute -bottom-4 -right-4 bg-background border border-border/50 p-6 rounded-3xl shadow-2xl animate-float">
                <div className="text-3xl font-black text-primary">99.4%</div>
                <div className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">
                  Data Precision
                </div>
              </div>
            </div>
          </ScrollAnimation>

          {/* Right Column: Content */}
          <div className="space-y-8">
            <SectionTitle
              tag="The CodeCrafters Vision"
              title="Building a Digital Health Ecosystem"
              subtitle="FitFlow Pro doesn't just track metrics; it builds a digital architecture for discipline. We turn fitness progress from a feeling into a predictable outcome through precise profiling and data-driven insights."
              align="left"
            />

            <ScrollAnimation
              direction="up"
              staggerChildren={0.1}
              className="space-y-4 pt-4"
            >
              {impactPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-4 group cursor-default"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Check size={14} strokeWidth={3.5} />
                  </div>
                  <span className="font-bold text-foreground/80 group-hover:text-foreground transition-colors">
                    {point}
                  </span>
                </div>
              ))}
            </ScrollAnimation>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutImpact;
