"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Target, TrendingUp, Bell, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeInScroll from "@/components/ui/FadeInScroll";
import { Card, CardContent } from "@/components/ui/Card";

export default function GoalIntelligence() {
  return (
    <section className="py-24 bg-linear-to-b from-background to-secondary/30 relative overflow-hidden border-y border-border/50">
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Progress Card – Premium Dashboard Style */}
          <FadeInScroll delay={0}>
            <Card
              variant="glass"
              padding="lg"
              hoverEffect={false}
              className="relative shadow-xl shadow-primary/5 overflow-hidden rounded-3xl group border-border/50"
            >
              {/* Subtle background gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none group-hover:opacity-80 transition-opacity duration-300" />

              <CardContent className="relative z-10 p-0">
                <h4 className="text-2xl font-heading font-bold mb-8 text-foreground tracking-tight text-center">
                  Current Goal Progress
                </h4>

                {/* Circular Progress Ring */}
                <div className="relative mx-auto w-48 h-48 mb-8">
                  {/* Outer glow */}
                  <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-300" />

                  <svg
                    className="relative w-full h-full -rotate-90 drop-shadow-md"
                    viewBox="0 0 100 100"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="hsl(var(--muted))"
                      strokeWidth="10"
                      className="opacity-30"
                    />
                    {/* SVG Progress Circle (75% Complete) */}
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray="263.9"
                      strokeDashoffset="66" // ((1 - 0.75) * 263.9)
                      className="text-primary transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-5xl font-extrabold text-foreground group-hover:scale-105 transition-transform duration-300">
                      75<span className="text-3xl text-primary">%</span>
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mt-1">
                      Completed
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center justify-center w-full mb-8">
                  <div className="px-4 py-1.5 rounded-full bg-secondary/80 border border-border/50 text-sm font-medium text-muted-foreground shadow-sm">
                    <span className="text-foreground font-bold">3 weeks</span>{" "}
                    remaining •{" "}
                    <span className="text-emerald-500 font-bold">
                      On track!
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background/60 backdrop-blur-sm border border-border/50 p-5 rounded-2xl text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Target Weight
                    </p>
                    <p className="text-2xl font-bold text-foreground">70 kg</p>
                  </div>

                  <div className="bg-background/60 backdrop-blur-sm border border-border/50 p-5 rounded-2xl text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      Current Weight
                    </p>
                    <p className="text-2xl font-bold text-accent">74 kg</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </FadeInScroll>

          {/* Right: Content */}
          <div className="space-y-8">
            <FadeInScroll delay={150}>
              <SectionTitle
                tag="Intelligence"
                title={
                  <>
                    Goal <span className="text-primary">Intelligence</span>{" "}
                    System
                  </>
                }
                subtitle="Set powerful, deadline-driven goals. Get automatic milestone tracking, real-time progress insights, and smart recommendations that adapt to your performance."
                align="left"
                className="mb-6 lg:mb-8"
              />
            </FadeInScroll>

            <div className="space-y-3">
              {[
                {
                  text: "Milestone-based progress tracking",
                  icon: Target,
                  color: "text-primary",
                  bg: "bg-primary/10",
                },
                {
                  text: "Real-time completion percentage & predictions",
                  icon: TrendingUp,
                  color: "text-blue-500",
                  bg: "bg-blue-500/10",
                },
                {
                  text: "Smart deadline countdown with alerts",
                  icon: Bell,
                  color: "text-orange-500",
                  bg: "bg-orange-500/10",
                },
                {
                  text: "AI-powered performance recommendations",
                  icon: Sparkles,
                  color: "text-accent",
                  bg: "bg-accent/10",
                },
              ].map((item, i) => (
                <FadeInScroll key={i} delay={250 + i * 100}>
                  <div className="flex items-center gap-4 group p-3 rounded-2xl hover:bg-card border border-transparent hover:border-border/50 hover:shadow-sm transition-all duration-300">
                    <div
                      className={cn(
                        "p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110",
                        item.bg,
                      )}
                    >
                      <item.icon className={cn("w-5 h-5", item.color)} />
                    </div>
                    <span className="text-muted-foreground font-medium group-hover:text-foreground transition-colors duration-200">
                      {item.text}
                    </span>
                  </div>
                </FadeInScroll>
              ))}
            </div>

            <FadeInScroll delay={700}>
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight />}
                iconPlacement="right"
              >
                Set Your First Goal
              </Button>
            </FadeInScroll>
          </div>
        </div>
      </Container>
    </section>
  );
}
