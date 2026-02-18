import HeroSection from "@/components/modules/home/HeroSection";
import StatsSection from "@/components/modules/home/StatsSection";
import AboutSection from "@/components/modules/home/AboutSection";
import SmartSystemFramework from "@/components/modules/home/SmartSystemFramework";
import FeaturesSection from "@/components/modules/home/FeaturesSection";
import WorkoutPrograms from "@/components/modules/home/WorkoutPrograms";
import PricingSection from "@/components/modules/home/PricingSection";
import CTASection from "@/components/modules/home/CTASection";
import ComparisonSection from "@/components/modules/home/ComparisonSection";

import Hero from "@/components/modules/home/Hero";
import CTA from "@/components/modules/home/CTA";
import Testimonial from "@/components/modules/home/Testimonial";
import Gamify from "@/components/modules/home/Gamify";
import GoalIntelligence from "@/components/modules/home/GoalIntelligence";
import HealthEcosystem from "@/components/modules/home/HealthEcosystem";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <Hero />
      {/* <HeroSection /> */}

      {/* 2. Brand Stats */}
      <StatsSection />

      {/* 3. About Us */}
      {/* <AboutSection /> */}

      {/* 4. Smart System Framework */}
      <SmartSystemFramework />

      {/* 5. Core Features */}
      {/* <FeaturesSection /> */}

      {/* 6. Goal Intelligence Section */}
      <GoalIntelligence />

      {/* 7. Health Eco System Section */}
      <HealthEcosystem />

      {/* 8. Featured Programs */}
      {/* <WorkoutPrograms /> */}

      {/* 9. Gamification */}
      <Gamify />

      {/* 10. Testimonials */}
      <Testimonial />

      {/* 11. Comparison Section */}
      <ComparisonSection />

      {/* 12. Membership/Pricing */}
      {/* <PricingSection /> */}

      {/* 13. Call To Action */}
      <CTA />
      {/* <CTASection /> */}
    </main>
  );
}
