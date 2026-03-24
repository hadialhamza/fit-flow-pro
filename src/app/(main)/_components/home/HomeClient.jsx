"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";

import Hero from "./hero/Hero";
import AboutSection from "./AboutSection";
import FeaturesSection from "./features/FeaturesSection";
import HowItWorks from "./HowItWorks";
import StatsSection from "./StatsSection";
import Gamification from "./Gamification";
import Testimonial from "./Testimonial";
import PricingSection from "./PricingSection";
import CTA from "./CTA";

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
