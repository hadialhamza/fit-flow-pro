import React from "react";
import PageHeader from "../_components/PageHeader";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import {
  Dumbbell,
  Apple,
  LineChart,
  Target,
  Zap,
  Shield,
  Users,
  Award,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

export const metadata = {
  title: "Platform Features | FitFlow Pro",
  description:
    "Explore the powerful features of FitFlow Pro designed to simplify your fitness journey.",
};

const FeatureCard = ({ icon: Icon, title, description }) => (
  <Card className="group hover:border-primary/50 transition-all duration-300 bg-card/50 backdrop-blur-sm border-border/50 shadow-sm relative overflow-hidden">
    <div className="absolute top-0 right-0 p-8 -mr-4 -mt-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
      <Icon className="w-24 h-24 text-primary" />
    </div>
    <CardContent className="p-8">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </CardContent>
  </Card>
);

export default function FeaturesPage() {
  const features = [
    {
      icon: Dumbbell,
      title: "Smart Workout Logging",
      description:
        "Log your sets, reps, and weights with ease. Our intuitive interface remembers your previous sessions to help you push for more.",
    },
    {
      icon: Apple,
      title: "Nutrition Planning",
      description:
        "Comprehensive meal tracking with a massive food database. Monitor your macros and calories to perfectly align with your goals.",
    },
    {
      icon: LineChart,
      title: "Advanced Analytics",
      description:
        "Visualize your progress with dynamic charts and heatmaps. Track strength gains, body composition, and caloric trends over time.",
    },
    {
      icon: Target,
      title: "Goal Management",
      description:
        "Set personalized fitness goals and streaks. Our system keeps you accountable with daily reminders and progress notifications.",
    },
    {
      icon: Users,
      title: "Trainer Integration",
      description:
        "Connect with certified trainers directly. Get personalized plans and feedback right within the platform's dashboard.",
    },
    {
      icon: Award,
      title: "Gamified Achievements",
      description:
        "Earn badges and rewards as you hit milestones. Level up your profile and stay motivated through our unique reward system.",
    },
    {
      icon: Zap,
      title: "Real-time Syncing",
      description:
        "Your data stays up-to-date across all devices instantly through our secure real-time notification and syncing system.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description:
        "Your health and fitness data is sensitive. We use enterprise-grade encryption to ensure only you have access to your info.",
    },
  ];

  return (
    <main className="min-h-screen bg-background pb-24">
      <PageHeader
        title="Platform Features"
        imageSrc="/assets/page/features-page.svg"
        imageAlt="FitFlow Pro Features"
      />

      <Container className="mt-16 md:mt-24">
        <SectionTitle
          tag="Abilities"
          title="Designed for Performance"
          subtitle="FitFlow Pro combines science-backed tracking with a modern interface to give you the ultimate edge in your fitness journey."
          align="center"
          className="mx-auto mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>

        {/* Call to Action Section */}
        <div className="mt-24 p-12 rounded-4xl bg-linear-to-br from-primary/10 via-secondary/5 to-background border border-primary/20 text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 blur-[100px] pointer-events-none" />
          <h2 className="text-3xl font-bold font-heading mb-6 relative z-10">
            Ready to transform your routine?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto relative z-10">
            Join thousands of users who have optimized their lifestyles with
            FitFlow Pro's data-driven approach.
          </p>
          <div className="flex justify-center gap-4 relative z-10">
            <a
              href="/register"
              className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
            >
              Get Started Now
            </a>
            <a
              href="/about-us"
              className="px-8 py-3 bg-secondary/10 text-foreground rounded-xl font-bold hover:bg-secondary/20 transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </Container>
    </main>
  );
}
