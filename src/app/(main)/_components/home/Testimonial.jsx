import React from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import TestimonialSlider from "./TestimonialSlider";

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
    feedback:
      "Tracking my workouts has never been easier. Absolute game changer.",
    initials: "DL",
    gradient: "from-indigo-500 to-cyan-500",
  },
  {
    id: 5,
    name: "Aisha",
    result: "Lost 10kg & gained confidence",
    feedback:
      "Feels like having a personal trainer in my pocket. Highly recommended.",
    initials: "AR",
    gradient: "from-rose-500 to-red-500",
  },
];

export default function Testimonial() {
  return (
    <section className="py-20 bg-secondary overflow-hidden border-t border-border/50 relative">
      <Container>
        <ScrollAnimation direction="up" delay={0}>
          <SectionTitle
            tag="Testimonials"
            title="What Our Users Say"
            subtitle="Real stories from people who transformed their fitness journey."
            align="center"
          />
        </ScrollAnimation>
      </Container>

      {/* Infinite Scrolling Track Wrapper */}
      <ScrollAnimation direction="up" delay={0.2} className="w-full mt-10">
        <TestimonialSlider testimonials={testimonials} />
      </ScrollAnimation>
    </section>
  );
}
