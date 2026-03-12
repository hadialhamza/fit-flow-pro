"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";

import Hero from "@/components/modules/home/hero/Hero";
import AboutSection from "@/components/modules/home/AboutSection";
import FeaturesSection from "@/components/modules/home/features/FeaturesSection";
import HowItWorks from "@/components/modules/home/HowItWorks";
import StatsSection from "@/components/modules/home/StatsSection";
import Gamification from "@/components/modules/home/Gamification";
import Testimonial from "@/components/modules/home/Testimonial";
import PricingSection from "@/components/modules/home/PricingSection";
import CTA from "@/components/modules/home/CTA";

export default function HomeClient({ initialData }) {
  const { data: content } = useQuery({
    queryKey: ["homepageContent"],
    queryFn: async () => {
      const { data } = await axiosInstance.get("/content");
      return data?.data || null;
    },
    initialData,
    refetchOnWindowFocus: true, 
  });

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
