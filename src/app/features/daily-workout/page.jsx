"use client";

import React, { useState } from "react";
import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import SectionTitle from "@/components/ui/SectionTitle";
import { Check, X, Flame, BarChart3, Calendar } from "lucide-react";
import Link from "next/link";

/* =========================================================
   LOGIN REQUIRED MODAL
========================================================= */
const LoginRequiredModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-background rounded-2xl p-8 max-w-md w-full shadow-xl border">
        <h3 className="text-2xl font-bold mb-2">
          You’re one step away 🚀
        </h3>
        <p className="text-muted-foreground mb-6">
          Create a free account to save workouts, track progress,
          and build unstoppable consistency.
        </p>

        <div className="flex gap-3">
          <Link href="/register">
          <Button className="flex-1">Create Free Account</Button>
          </Link>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   HERO + TRUST SIGNALS
========================================================= */
const HeroSection = () => (
  <section className="pt-24 pb-16 bg-gradient-to-b from-background to-secondary/20">
    <Container>
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          Track Every Rep. <br /> Own Every Day.
        </h1>

        <p className="text-lg text-muted-foreground">
          Log workouts, stay consistent, and see your progress —
          without spreadsheets or confusion.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Button size="lg">Start Tracking Free</Button>
          <Button variant="ghost">See How It Works ↓</Button>
        </div>

        <div className="flex justify-center gap-8 pt-8 text-sm text-muted-foreground">
          <span>🔥 1.2M+ workouts logged</span>
          <span>⏱ 12 sec avg logging</span>
          <span>💪 85% consistency rate</span>
        </div>
      </div>
    </Container>
  </section>
);

/* =========================================================
   DEMO WORKOUT LOGGER
========================================================= */
const DemoWorkoutLogger = ({ onLocked }) => (
  <section className="py-20">
    <Container>
      <SectionTitle
        title="Try logging a workout (Demo)"
        subtitle="This is how simple real tracking feels."
        align="center"
      />

      <div className="max-w-xl mx-auto mt-10 bg-card border rounded-2xl p-6 space-y-4">
        <input
          className="w-full border rounded-lg p-3"
          defaultValue="Bench Press"
        />
        <div className="grid grid-cols-3 gap-3">
          <input className="border rounded-lg p-3" defaultValue="4" />
          <input className="border rounded-lg p-3" defaultValue="8" />
          <input className="border rounded-lg p-3" defaultValue="45" />
        </div>

        <Button className="w-full mt-4" onClick={onLocked}>
          Save Workout
        </Button>
      </div>
    </Container>
  </section>
);

/* =========================================================
   WEEKLY CALENDAR PREVIEW
========================================================= */
const WeeklyCalendarPreview = ({ onLocked }) => (
  <section className="py-20 bg-secondary/20">
    <Container>
      <SectionTitle
        title="Consistency, visualized"
        subtitle="Small actions. Big results."
        align="center"
      />

      <div
        className="mt-10 max-w-lg mx-auto bg-background border rounded-xl p-4 cursor-pointer"
        onClick={onLocked}
      >
        <div className="grid grid-cols-7 text-center text-sm">
          {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => (
            <div key={i} className="space-y-1">
              <div>{d}</div>
              {i < 3 ? (
                <Check className="mx-auto text-primary" />
              ) : (
                <X className="mx-auto text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground mt-4">
        View your full calendar →
      </p>
    </Container>
  </section>
);

/* =========================================================
   ANALYTICS PREVIEW
========================================================= */
const AnalyticsPreview = ({ onLocked }) => (
  <section className="py-20">
    <Container>
      <SectionTitle
        title="Know what’s working"
        subtitle="Track calories, workouts and weekly trends."
        align="center"
      />

      <div className="max-w-xl mx-auto mt-10 bg-card border rounded-2xl p-6 flex items-center justify-between">
        <div>
          <h4 className="font-semibold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            FitFlow Burned (Demo)
          </h4>
          <p className="text-sm text-muted-foreground">
            Visual analytics unlock after signup
          </p>
        </div>

        <Button size="sm" onClick={onLocked}>
          Unlock Full Analytics
        </Button>
      </div>
    </Container>
  </section>
);

/* =========================================================
   STREAK PREVIEW
========================================================= */
const StreakPreview = ({ onLocked }) => (
  <section className="py-20 bg-secondary/20">
    <Container>
      <div className="max-w-xl mx-auto bg-background border rounded-2xl p-6 flex items-center justify-between">
        <div>
          <h4 className="font-semibold flex items-center gap-2">
            <Flame className="text-orange-500" /> 5 Day Streak
          </h4>
          <p className="text-sm text-muted-foreground">
            Don’t break the streak.
          </p>
        </div>

        <Button onClick={onLocked}>Protect Streak</Button>
      </div>
    </Container>
  </section>
);

/* =========================================================
   FINAL CTA
========================================================= */
const FinalCTA = () => (
  <section className="py-24">
    <Container>
      <div className="text-center max-w-2xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold">
          Your next workout deserves to be tracked.
        </h2>
        <p className="text-muted-foreground">
          Start building consistency today — your future self will thank you.
        </p>
        <Button size="lg">Start Tracking Free</Button>
      </div>
    </Container>
  </section>
);

/* =========================================================
   PAGE EXPORT
========================================================= */
export default function DailyWorkoutPage() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <HeroSection />
      <DemoWorkoutLogger onLocked={() => setOpen(true)} />
      <WeeklyCalendarPreview onLocked={() => setOpen(true)} />
      <AnalyticsPreview onLocked={() => setOpen(true)} />
      <StreakPreview onLocked={() => setOpen(true)} />
      <FinalCTA />
      

      <LoginRequiredModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

























































// import AnalyticsPreview from '@/components/features/AnalyticsPreview.jsx';
// import DemoWorkoutLogger from '@/components/features/DemoWorkoutLogger';
// import StreakPreview from '@/components/features/StreakPreview';
// import WeeklyCalendarPreview from '@/components/features/WeeklyCalendarPreview';
// import React from 'react';

// const DailyWorkout = () => {
//     return (
//         <div>

//             <DemoWorkoutLogger></DemoWorkoutLogger>
//             <WeeklyCalendarPreview></WeeklyCalendarPreview>
//             <AnalyticsPreview></AnalyticsPreview>
//             <StreakPreview></StreakPreview>
            
//         </div>
//     );
// };

// export default DailyWorkout;