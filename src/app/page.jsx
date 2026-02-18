import HeroSection from "@/components/modules/home/HeroSection";
import StatsSection from "@/components/modules/home/StatsSection";
import AboutSection from "@/components/modules/home/AboutSection";
import FeaturesSection from "@/components/modules/home/FeaturesSection";
import WorkoutPrograms from "@/components/modules/home/WorkoutPrograms";
import PricingSection from "@/components/modules/home/PricingSection";
import CTASection from "@/components/modules/home/CTASection";
import ComparisonSection from "@/components/modules/home/ComparisonSection";

import Hero from "@/components/modules/home/Hero";
import CTA from "@/components/modules/home/CTA";
import Testimonial from "@/components/modules/home/Testimonial";
import Gamify from "@/components/modules/home/Gamify";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <Hero />
      <HeroSection />

      {/* 2. Brand Stats */}
      <StatsSection />

      {/* 3. About Us */}
      <AboutSection />

      {/* 4. Core Features */}
      <FeaturesSection />

      {/* Goal Intelligence Section */}

      <GoalIntelligence />

      {/* Health Eco System Section */}

      <HealthEcosystem />
      {/* 5. Featured Programs */}
      <WorkoutPrograms />

      {/* Gamification */}
      <Gamify />

      {/* Testimonials */}
      <Testimonial />
      {/* Compraison section  */}
      <ComparisonSection></ComparisonSection>

      {/* 6. Membership/Pricing */}
      <PricingSection />

      {/* 7. Call To Action */}
      <CTA />
      {/* <CTASection /> */}
    </main>
  );
}
