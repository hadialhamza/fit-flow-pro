import React from "react";
import BlogHero from "./_components/BlogHero";
import FeaturedPost from "./_components/FeaturedPost";
import BlogCategories from "./_components/BlogCategories";
import BlogGrid from "./_components/BlogGrid";
import NewsletterCTA from "./_components/NewsletterCTA";

export const metadata = {
  title: "Blog | FitFlow Pro Insights",
  description: "Stay updated with the latest in fitness science, nutrition protocols, and health tracking insights from FitFlow Pro.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <BlogHero />
      <FeaturedPost />
      <BlogCategories />
      <BlogGrid />
      <NewsletterCTA />
    </main>
  );
}
