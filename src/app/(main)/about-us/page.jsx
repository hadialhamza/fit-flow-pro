import PageHeader from "../_components/PageHeader";
import AboutHero from "./_components/AboutHero";
import AboutPillars from "./_components/AboutPillars";
import AboutImpact from "./_components/AboutImpact";
import AboutRoadmap from "./_components/AboutRoadmap";
import AboutTechStack from "./_components/AboutTechStack";
import AboutCTA from "./_components/AboutCTA";

export const metadata = {
  title: "About Us",
  description:
    "Learn more about FitFlow Pro and our mission to revolutionize fitness tracking.",
};

export default function AboutUs() {
  return (
    <main>
      <PageHeader
        title="About FitFlow Pro"
        imageSrc="/assets/page/about-page.svg"
      />

      {/* Redesigned Content Sections */}
      <AboutHero />
      <AboutPillars />
      <AboutImpact />
      <AboutRoadmap />
      <AboutTechStack />
      <AboutCTA />
    </main>
  );
}
