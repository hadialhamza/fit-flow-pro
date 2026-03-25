import React from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { Code2, LayoutDashboard, Palette, Shapes } from "lucide-react";
import { cn } from "@/lib/utils";

const techStack = [
  {
    name: "Next.js 16",
    metric: "Framework",
    description:
      "Server-side rendering and static generation for peak performance.",
    icon: Code2,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "React 19",
    metric: "Interface",
    description:
      "Highly interactive and fluid UI components for a modern experience.",
    icon: LayoutDashboard,
    gradient: "from-primary to-primary/80",
  },
  {
    name: "Tailwind v4",
    metric: "Styling",
    description:
      "Atomic utility-first CSS for modular and maintainable design.",
    icon: Palette,
    gradient: "from-violet-500 to-purple-500",
  },
  {
    name: "Lucide Icons",
    metric: "Visuals",
    description: "Beautifully crafted SVG icons for clarity and engagement.",
    icon: Shapes,
    gradient: "from-amber-500 to-orange-500",
  },
];

const AboutTechStack = () => {
  return (
    <section className="py-24 bg-background">
      <Container className="text-center">
        <SectionTitle
          tag="The Technology"
          title="The Digital Engine"
          subtitle="FitFlow Pro is built with cutting-edge tools to ensure speed, security, and scalability."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {techStack.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <ScrollAnimation key={tech.name} direction="up" delay={idx * 0.1}>
                <div className="flex items-center gap-6 p-8 rounded-[2.5rem] bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 group shadow-sm hover:shadow-lg">
                  {/* Icon Pill Style (Matching Home Step Card Pill) */}
                  <div
                    className={cn(
                      "w-16 h-16 rounded-3xl flex items-center justify-center text-white shadow-lg shrink-0 transform group-hover:rotate-6 transition-transform",
                      "bg-linear-to-br",
                      tech.gradient,
                    )}
                  >
                    <Icon size={32} strokeWidth={2.5} />
                  </div>

                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {tech.name}
                      </h4>
                      <span className="text-[9px] font-black uppercase tracking-widest text-primary px-2 py-0.5 bg-primary/10 rounded-full">
                        {tech.metric}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                      {tech.description}
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default AboutTechStack;
