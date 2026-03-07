import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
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
    title: "Workout",
    description:
      "The Best Body Fitness in Town Authoritatively disseminate multimedia based",
    iconName: "feature2",
    bgImage: feature1Img,
  },
  {
    id: 2,
    title: "Heart Health",
    description:
      "Keep your heart healthy with our customized cardio and endurance plans.",
    iconName: "feature3",
    bgImage: feature2Img,
  },
  {
    id: 3,
    title: "Daily Activity",
    description:
      "Track your everyday movements and stay active with zero friction.",
    iconName: "feature1",
    bgImage: feature3Img,
  },
  {
    id: 4,
    title: "Rewards",
    description:
      "Earn badges and trophies as you hit your fitness milestones week by week.",
    iconName: "feature4",
    bgImage: feature4Img,
  },
  {
    id: 5,
    title: "Nutrition",
    description:
      "Get personalized meal plans and nutritional advice from expert dietitians.",
    iconName: "feature5",
    bgImage: feature5Img,
  },
  {
    id: 6,
    title: "Time Tracker",
    description:
      "Optimize your workouts using our built-in high intensity interval timers.",
    iconName: "feature6",
    bgImage: feature6Img,
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-background min-h-[70vh] relative overflow-hidden">
      {/* Interactive Dotted Background overlay */}
      <div
        className="absolute inset-0 opacity-20 dark:opacity-10"
        style={{
          backgroundImage: "radial-gradient(currentColor 2px, transparent 2px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Background Decorative Text matching screenshot */}
      <DecorativeElements
        text={
          <div className="flex flex-col transform -skew-x-12 italic leading-[0.8] opacity-60">
            <span>NO</span>
            <span>DAYS</span>
            <span>OFF</span>
          </div>
        }
        align="left"
        textClassName="top-1/2 left-0 -translate-y-1/2 ml-4 -z-0"
      />

      <Container className="relative z-10">
        <SectionTitle
          tag="Core Features"
          title="Elevate Your Fitness Journey"
          subtitle="Discover what makes FitFlow Pro the best choice for your fitness journey."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16 mt-16 pb-10">
          {featuresData.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              iconName={feature.iconName}
              bgImage={feature.bgImage}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturesSection;
