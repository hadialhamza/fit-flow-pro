"use client";

import { Button } from "@/components/ui/Button";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import HeroTrustBar from "./HeroTrustBar";

export default function HeroAnimations() {
  return (
    <div className="flex flex-col">
      <div className="animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-both inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-5">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
        <span className="text-xs font-semibold text-primary tracking-widest uppercase">
          AI-Powered Fitness Platform
        </span>
      </div>

      <div className="mb-5 space-y-1">
        <h1 className="animate-in fade-in slide-in-from-bottom-3 duration-500 delay-100 fill-mode-both font-heading text-4xl lg:text-5xl font-bold text-primary leading-tight">
          Train Smarter.
        </h1>
        <p className="animate-in fade-in slide-in-from-bottom-3 duration-500 delay-150 fill-mode-both font-heading text-4xl lg:text-5xl font-bold text-foreground leading-tight">
          Track Better.
        </p>
        <p className="animate-in fade-in slide-in-from-bottom-3 duration-500 delay-200 fill-mode-both font-heading text-4xl lg:text-5xl font-bold text-accent leading-tight">
          Transform Faster.
        </p>
      </div>

      <p className="animate-in fade-in duration-500 delay-300 fill-mode-both text-sm lg:text-base text-muted-foreground mb-7 max-w-md leading-relaxed">
        FitFlow Pro combines intelligent tracking, data-driven insights, and
        personalized planning to help you achieve your fitness goals with
        precision and consistency.
      </p>

      <div className="animate-in fade-in duration-500 delay-500 fill-mode-both flex flex-wrap gap-3">
        <Link href="/register">
          <Button size="md" icon={ArrowRight} iconPlacement="right">
            Start Your Journey
          </Button>
        </Link>
        <Link href="/features">
          <Button size="md" variant="outline" icon={Play} iconPlacement="left">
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
