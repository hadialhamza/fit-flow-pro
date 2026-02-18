"use client";

import { Check, X, Smartphone } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const COMPARISON_DATA = [
  {
    left: "Generic workout plans",
    right: "Personalized smart planning",
  },
  {
    left: "Manual tracking",
    right: "Smart auto-calculated metrics",
  },
  {
    left: "No nutrition insights",
    right: "Nutrition & meal planning",
  },
  {
    left: "No motivation system",
    right: "Streaks, badges & gamification",
  },
  {
    left: "Limited progress view",
    right: "Visual analytics dashboard",
  },
];

const ComparisonSection = () => {
  return (
    <section className="py-24 bg-background">
      <Container>
        {/* Section Heading */}
        <SectionTitle
          title="Why FitFlowPro is Different"
          subtitle="A smarter way to plan, track, and transform your fitness journey."
          align="center"
        />

        {/* Comparison Card */}
      
      </Container>
    </section>
  );
};

export default ComparisonSection;