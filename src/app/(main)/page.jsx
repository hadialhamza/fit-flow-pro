import StatsSection from "@/components/modules/home/StatsSection";
import SmartSystemFramework from "@/components/modules/home/SmartSystemFramework";
import ComparisonSection from "@/components/modules/home/ComparisonSection";
import Hero from "@/components/modules/home/Hero";
import CTA from "@/components/modules/home/CTA";
import Testimonial from "@/components/modules/home/Testimonial";
import Gamify from "@/components/modules/home/Gamify";
import GoalIntelligence from "@/components/modules/home/GoalIntelligence";
import HealthEcosystem from "@/components/modules/home/HealthEcosystem";
import Logo from "@/components/ui/Logo";

export const metadata = {
  title: "FitFlow Pro — Train Smarter, Track Better, Transform Faster",
  description:
    "FitFlow Pro combines intelligent tracking, data-driven insights, and personalized planning to help you achieve your fitness goals.",
};

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <Hero />
      {/* <HeroSection /> */}

      {/* 2. Brand Stats */}
      <StatsSection />

      {/* 3. Smart System Framework */}
      <SmartSystemFramework />

      {/* 4. Goal Intelligence Section */}
      <GoalIntelligence />

      {/* 5. Health Eco System Section */}
      <HealthEcosystem />

      {/* 6. Gamification */}
      <Gamify />

      {/* 7. Testimonials */}
      <Testimonial />

      {/* 8. Comparison Section */}
      <ComparisonSection />

      {/* 9. Call To Action */}
      <CTA />
    </main>
  );
}
