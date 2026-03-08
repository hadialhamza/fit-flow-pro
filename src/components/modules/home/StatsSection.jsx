import React from "react";
import { Users, Dumbbell, Trophy, Activity } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";

const statsData = [
  {
    id: 1,
    value: "15k",
    suffix: "+",
    label: "Active Members",
    icon: Users,
  },
  {
    id: 2,
    value: "500",
    suffix: "+",
    label: "Workout Plans",
    icon: Dumbbell,
  },
  {
    id: 3,
    value: "50",
    suffix: "+",
    label: "Expert Trainers",
    icon: Activity,
  },
  {
    id: 4,
    value: "98",
    suffix: "%",
    label: "Success Rate",
    icon: Trophy,
  },
];

const StatsSection = () => {
  return (
    <section
      className="relative py-20 overflow-hidden bg-fixed bg-center bg-cover bg-no-repeat text-white"
      style={{
        backgroundImage:
          'url("https://res.cloudinary.com/djmfhatti/image/upload/v1772998023/stats-section-image_ziuj3e.png")',
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <Container className="relative z-10">
        <div className="flex flex-col items-center">
          <SectionTitle
            tag="Global Reach"
            title="Numbers speaking for themselves"
            titleClassName="text-white"
            subtitleClassName="text-gray-300"
            subtitle="Gymat has built a strong community over the years. Join thousands of users transforming their lives with our intelligent fitness ecosystem, modern equipment, and expert trainers."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-7">
            {statsData.map((stat, index) => (
              <ScrollAnimation
                key={stat.id}
                delay={index * 0.15}
                direction="up"
                className="h-full"
              >
                <div className="flex flex-col items-center text-center p-8 h-full justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl shadow-lg hover:bg-white/10 transition-colors duration-300 group">
                  {/* Icon */}
                  <div className="mb-6 text-gray-300 group-hover:text-primary transition-colors duration-300">
                    <stat.icon
                      className="w-12 h-12 md:w-14 md:h-14 drop-shadow-md"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Value & Suffix */}
                  <h3 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-3 flex items-center justify-center tracking-tight">
                    {stat.value}
                    <span className="text-primary ml-1 drop-shadow-sm">
                      {stat.suffix}
                    </span>
                  </h3>

                  {/* Label */}
                  <p className="text-sm md:text-base text-gray-300 font-bold uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default StatsSection;
