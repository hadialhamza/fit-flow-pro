"use client";

import React from "react";
import Link from "next/link";
import { Home, Search, Map } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden py-24 border-t border-border/50 animate-in fade-in duration-1000">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-[pulse_4s_ease-in-out_infinite]" />
        <div className="absolute bottom-[20%] right-[20%] w-72 h-72 bg-accent/20 rounded-full blur-[100px] animate-[pulse_5s_ease-in-out_infinite_reverse]" />
      </div>
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[3rem_3rem] pointer-events-none" />

      <Container className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        {/* Abstract 404 Shape */}
        <div className="relative mb-6 md:mb-10 flex flex-col items-center animate-in slide-in-from-bottom-8 duration-700">
          <div className="flex items-center justify-center relative">
            <h1 className="text-8xl md:text-[200px] font-heading font-black text-transparent bg-clip-text bg-linear-to-br from-primary via-accent to-background opacity-90 drop-shadow-lg select-none leading-none tracking-tighter">
              404
            </h1>

            {/* Absolute "Not Found" Text overlaying the numbers */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 animate-in zoom-in-75 duration-700 delay-300 fill-mode-both">
              <h2 className="text-3xl md:text-6xl font-black text-foreground drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] uppercase tracking-[0.2em]">
                Not Found
              </h2>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 md:bottom-10 h-1/2 bg-linear-to-t from-background to-transparent pointer-events-none" />

          {/* Floating badge */}
          <div className="absolute top-0 right-[-10%] md:right-[-5%] bg-secondary/80 backdrop-blur-md border border-border/50 px-4 py-2 rounded-full text-sm font-medium text-foreground flex items-center gap-2 shadow-lg z-20 animate-[bounce_3s_infinite]">
            <Search className="w-4 h-4 text-primary" />
            <span>Missing</span>
          </div>
        </div>

        {/* Text Content */}
        <div className="max-w-2xl space-y-6 animate-in slide-in-from-bottom-6 duration-700 delay-200 fill-mode-both">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground tracking-tight">
            Lost in the Ecosystem?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
            The page you are looking for does not exist, has been moved, or you
            took a wrong turn. Let&apos;s get you back on track to achieving
            your fitness goals.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 animate-in slide-in-from-bottom-6 duration-700 delay-500 fill-mode-both">
          <Link href="/">
            <Button
              size="lg"
              className="h-14 px-8 text-base"
              icon={<Home className="w-5 h-5" />}
              iconPlacement="right"
            >
              Back to Home
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base"
              icon={<Map className="w-5 h-5" />}
              iconPlacement="left"
            >
              View Sitemap
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
