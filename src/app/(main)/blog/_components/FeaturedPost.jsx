import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Clock, User } from "lucide-react";

const FeaturedPost = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <DecorativeElements
        text="FEATURED"
        textClassName="lg:-left-40 -rotate-90 opacity-10"
        align={{ text: "left" }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left Column: Visual */}
          <ScrollAnimation direction="left" className="relative group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 rounded-full blur-[80px] bg-primary/15 transition-all duration-700 group-hover:bg-primary/25"></div>
            
            <div className="relative aspect-video w-full rounded-[2.5rem] overflow-hidden border border-border/50 shadow-2xl">
              <Image
                src="/assets/svg/feature1.svg" 
                alt="Featured Article"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 flex items-center gap-4">
                 <span className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest">
                    Editor&apos;s Choice
                 </span>
              </div>
            </div>
          </ScrollAnimation>

          {/* Right Column: Content */}
          <div className="space-y-8">
            <SectionTitle
              tag="September 2026"
              title="Maximizing Your BMR: The Science of Metabolic Efficiency"
              subtitle="Understanding your Basal Metabolic Rate is the first step toward intelligent weight management. Our latest research dives deep into how lean muscle mass and thermic effects of food dictate your daily burn."
              align="left"
              className="mb-0"
            />

            <div className="flex items-center gap-8 text-sm text-muted-foreground font-medium">
                <div className="flex items-center gap-2">
                    <User size={16} className="text-primary" />
                    <span>Dr. Sarah Chen</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock size={16} className="text-primary" />
                    <span>8 Min Read</span>
                </div>
            </div>

            <ScrollAnimation direction="up" delay={0.4}>
                <Button variant="outline" className="rounded-full px-8 py-6 group hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                    Read the Full Paper
                    <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
            </ScrollAnimation>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedPost;
