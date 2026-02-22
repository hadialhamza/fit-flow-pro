import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import { Star } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FadeInScroll from "@/components/ui/FadeInScroll";

const testimonials = [
  {
    id: 1,
    name: "Sarah Kim",
    result: "Lost 15kg in 4 months",
    feedback:
      "FitFlow Pro completely changed how I approach fitness. The data insights helped me break through my plateau!",
    initials: "SK",
    gradient: "from-cyan-500 to-emerald-500",
  },
  {
    id: 2,
    name: "Marcus Peterson",
    result: "Built 8kg muscle",
    feedback:
      "The smart system takes all the guesswork out. I just follow the plan and track my progress. It works!",
    initials: "MP",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    result: "45-day streak",
    feedback:
      "Finally, a fitness app that understands me. The goal intelligence feature is incredible!",
    initials: "ER",
    gradient: "from-orange-500 to-pink-500",
  },
  {
    id: 4,
    name: "David Lee",
    result: "Improved stamina by 60%",
    feedback: "Tracking my workouts has never been easier. Absolute game changer.",
    initials: "DL",
    gradient: "from-indigo-500 to-cyan-500",
  },
  {
    id: 5,
    name: "Aisha Rahman",
    result: "Lost 10kg & gained confidence",
    feedback: "Feels like having a personal trainer in my pocket. Highly recommended.",
    initials: "AR",
    gradient: "from-rose-500 to-red-500",
  },
];

export default function Testimonial() {
  // Duplicate tracks for infinite seamless loop
  const track = [...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-background overflow-hidden border-t border-border/50 relative">
      <style>
        {`
          @keyframes infinite-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-infinite-scroll {
            animation: infinite-scroll 40s linear infinite;
          }
          .animate-infinite-scroll:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <Container>
        <FadeInScroll delay={0}>
          <SectionTitle
            tag="Testimonials"
            title="What Our Users Say"
            subtitle="Real stories from people who transformed their fitness journey."
            align="center"
            className="mb-16"
          />
        </FadeInScroll>
      </Container>

      {/* Infinite Scrolling Track Wrapper */}
      <FadeInScroll delay={200} className="w-full overflow-hidden relative pb-10">
        {/* Shadow overlays for smooth entry/exit edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

        <div className="flex animate-infinite-scroll w-max gap-6 px-6">
          {track.map((item, index) => (
            <Card
              key={index}
              variant="glass"
              hoverEffect={false}
              className="w-[320px] md:w-[380px] shrink-0 bg-card/60 border-border/50 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <CardContent className="p-6 md:p-8 flex flex-col h-full">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-yellow-400 drop-shadow-sm"
                    />
                  ))}
                </div>

                <p className="text-foreground/90 text-sm md:text-base leading-relaxed mb-8 grow">
                  "{item.feedback}"
                </p>

                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                  <div
                    className={`w-12 h-12 bg-linear-to-br ${item.gradient} rounded-full flex items-center justify-center shadow-md shrink-0`}
                  >
                    <span className="text-white font-bold tracking-wide">
                      {item.initials}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold tracking-tight">
                      {item.name}
                    </h4>
                    <span className="text-primary text-xs md:text-sm font-semibold">
                      {item.result}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </FadeInScroll>
    </section>
  );
}