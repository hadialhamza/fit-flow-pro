import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import FeatureCard from "./FeatureCard";
import feature1Img from "@/assets/svg/feature1.svg";
import feature2Img from "@/assets/svg/feature2.svg";
import feature3Img from "@/assets/svg/feature3.svg";
import feature4Img from "@/assets/svg/feature4.svg";
import feature5Img from "@/assets/svg/feature5.svg";
import feature6Img from "@/assets/svg/feature6.svg";

const featuresData = [
  {
    id: 1,
    title: "Daily Workout Logging",
    description:
      "Track your daily exercises, sets, reps and burned calories just like a digital fitness diary.",
    iconName: "feature1",
    bgImage: feature1Img,
    iconColor: "bg-blue-500",
  },
  {
    id: 2,
    title: "Custom Nutrition Planner",
    description:
      "Calculate your perfect macros — protein, carbs and fat — based on your fitness goals with daily meal tracking.",
    iconName: "feature2",
    bgImage: feature2Img,
    iconColor: "bg-emerald-500",
  },
  {
    id: 3,
    title: "Visual Exercise Library",
    description:
      "Step-by-step visual guides and instructions to help you perform every exercise with perfect form.",
    iconName: "feature3",
    bgImage: feature3Img,
    iconColor: "bg-violet-500",
  },
  {
    id: 4,
    title: "Lifestyle Tracker",
    description:
      "Track your water intake and sleep quality, because proper recovery is essential to achieving your fitness goals.",
    iconName: "feature4",
    bgImage: feature4Img,
    iconColor: "bg-cyan-500",
  },
  {
    id: 5,
    title: "Gamification & Badges",
    description:
      "Earn points by completing tasks, maintain your streak, and unlock badges like 'Nutrition King' or 'Hydration Hero'.",
    iconName: "feature5",
    bgImage: feature5Img,
    iconColor: "bg-orange-500",
  },
  {
    id: 6,
    title: "Smart AI Insights",
    description:
      "Powered by advanced Llama 3.3 AI to analyze your body metrics, reveal next steps and calculate your health score.",
    iconName: "feature6",
    bgImage: feature6Img,
    iconColor: "bg-purple-600",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-muted-foreground/5 min-h-[70vh] relative overflow-hidden">
      {/* Interactive Dotted Background overlay */}
      <div
        className="absolute inset-0 opacity-5 dark:opacity-10"
        style={{
          backgroundImage: "radial-gradient(currentColor 2px, transparent 2px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Background Decorative Text matching screenshot */}
      <DecorativeElements
        text="FEATURES"
        align="left"
        textClassName="-left-40"
      />

      <Container className="relative z-10">
        <SectionTitle
          tag="Core Features"
          title="Elevate Your Fitness Journey"
          subtitle="Discover what makes FitFlow Pro the best choice for your fitness journey."
          align="center"
        />

        <ScrollAnimation
          direction="up"
          staggerChildren={0.2}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 mt-14 pb-10"
        >
          {featuresData.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              iconName={feature.iconName}
              bgImage={feature.bgImage}
              iconColor={feature.iconColor}
            />
          ))}
        </ScrollAnimation>
      </Container>
    </section>
  );
};

export default FeaturesSection;
