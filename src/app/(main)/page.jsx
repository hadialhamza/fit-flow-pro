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

async function getDynamicContent() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/content`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || null;
  } catch (error) {
    console.error("Failed to fetch dynamic content:", error);
    return null;
  }
}

export default async function Home() {
  const content = await getDynamicContent();
  const heroData = content?.heroSection || null;
  const aboutData = content?.aboutSection || null;
  const statsData = content?.statsSection || null;

  return (
    <main className="flex flex-col flex-1 w-full">
      {/* 1. Hero Section */}
      <Hero data={heroData} />

      {/* 2. About Section */}
      <AboutSection data={aboutData} />

      {/* 3. Features Section */}
      <FeaturesSection />

      {/* 4. Brand Stats */}
      <StatsSection data={statsData} />

      {/* 5. How It Works Section */}
      <HowItWorks />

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
