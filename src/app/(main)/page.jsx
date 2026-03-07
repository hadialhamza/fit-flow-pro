import Hero from "@/components/modules/home/hero/Hero";
import AboutSection from "@/components/modules/home/AboutSection";
import FeaturesSection from "@/components/modules/home/features/FeaturesSection";
import HowItWorks from "@/components/modules/home/HowItWorks";
import StatsSection from "@/components/modules/home/StatsSection";
import Gamification from "@/components/modules/home/Gamification";
import Testimonial from "@/components/modules/home/Testimonial";
import PricingSection from "@/components/modules/home/PricingSection";
import CTA from "@/components/modules/home/CTA";

export const metadata = {
  title: "FitFlow Pro — Train Smarter, Track Better, Transform Faster",
  description:
    "FitFlow Pro combines intelligent tracking, data-driven insights, and personalized planning to help you achieve your fitness goals.",
};

export default function Home() {
  return (
    <main className="flex flex-col flex-1 w-full">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. About Section */}
      <AboutSection />

      {/* 3. Features Section */}
      <FeaturesSection />

      {/* 4. How It Works Section */}
      <HowItWorks />

      {/* 5. Brand Stats */}
      <StatsSection />

      {/* 6. Gamification */}
      <Gamification />

      {/* 7. Testimonials */}
      <Testimonial />

      {/* 8. Pricing Section */}
      <PricingSection />

      {/* 9. Call To Action */}
      <CTA />
    </main>
  );
}
