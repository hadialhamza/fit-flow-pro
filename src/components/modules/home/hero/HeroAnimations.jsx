import { Button } from "@/components/ui/Button";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import HeroTrustBar from "./HeroTrustBar";

import TypewriterText from "./TypewriterText";

export default function HeroAnimations() {
  return (
    <div className="flex flex-col">
      <div className="animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-both inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-5">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
        <span className="text-xs font-semibold text-primary tracking-widest uppercase">
          Ultimate Fitness App
        </span>
      </div>

      <div className="mb-6 space-y-1">
        <h1 className="animate-in fade-in slide-in-from-bottom-3 duration-500 delay-100 fill-mode-both font-heading text-[2.5rem] lg:text-[3.5rem] font-bold leading-[1.15] tracking-tight">
          <span className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-text-gradient">
            Level Up Your Fitness,
          </span>
          <br className="hidden lg:block" />
          <TypewriterText
            texts={[
              "Train Smarter Every Day.",
              "Track Progress Seamlessly.",
              "Transform Your Body.",
              "Crush Your Fitness Goals.",
              "Monitor Your Nutrition.",
              "Optimize Your Recovery.",
              "Build Lasting Habits.",
            ]}
            className="text-primary mt-2 block"
          />
        </h1>
      </div>

      <p className="animate-in fade-in duration-500 delay-300 fill-mode-both text-base lg:text-lg text-muted-foreground mb-8 max-w-135 leading-relaxed">
        FitFlow Pro is your ultimate health ecosystem. We combine intelligent
        workout tracking, real-time data-driven insights, and personalized
        nutrition planning to help you achieve your desired results flawlessly.
      </p>

      <div className="animate-in fade-in duration-500 delay-500 fill-mode-both flex flex-wrap gap-3">
        <Link href="/register">
          <Button size="md" icon={<ArrowRight />} iconPlacement="right">
            Start Your Journey
          </Button>
        </Link>
        <Link href="/features">
          <Button
            size="md"
            variant="outline"
            icon={<Play />}
            iconPlacement="left"
          >
            See How It Works
          </Button>
        </Link>
      </div>

      <div className="animate-in fade-in duration-700 delay-700 fill-mode-both">
        <HeroTrustBar />
      </div>
    </div>
  );
}
