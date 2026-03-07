import Image from "next/image";
import { Activity, Target, Brain, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { cn } from "@/lib/utils";

import howWork1Img from "@/assets/svg/how-work1.svg";
import howWork2Img from "@/assets/svg/how-work2.svg";
import howWork3Img from "@/assets/svg/how-work3.svg";
import howWork4Img from "@/assets/svg/how-work4.svg";

const stepsData = [
  {
    id: 1,
    title: "Tell Us About Yourself",
    description:
      "Set your age, weight, and fitness goals. Our system instantly generates your scientific BMI, BMR, and Daily Calorie Target (TDEE).",
    image: howWork1Img,
    icon: Activity,
    gradient: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20",
  },
  {
    id: 2,
    title: "Log Your Daily Actions",
    description:
      "Log your daily meals, workout routines, water intake, and sleep on your dashboard just like a digital diary.",
    image: howWork2Img,
    icon: Target,
    gradient: "from-violet-500 to-purple-500",
    shadow: "shadow-violet-500/20",
  },
  {
    id: 3,
    title: "Get Smart AI Guidance",
    description:
      "Feeling stuck? Our Llama 3.3 AI analyzes your data to provide real-time guidance, diet recommendations, and future predictions.",
    image: howWork3Img,
    icon: Brain,
    gradient: "from-primary to-primary/80",
    shadow: "shadow-primary/20",
  },
  {
    id: 4,
    title: "Level Up & Transform",
    description:
      "Consistently maintain your streak, unlock new badges, and successfully smash your desired fitness goals.",
    image: howWork4Img,
    icon: Zap,
    gradient: "from-amber-500 to-orange-500",
    shadow: "shadow-orange-500/20",
  },
];

const StepCard = ({ step, index, isReversed }) => {
  const Icon = step.icon;

  return (
    <ScrollAnimation
      direction={isReversed ? "right" : "left"}
      className="w-full"
    >
      <div
        className={cn(
          "grid grid-cols-1 lg:grid-cols-2 gap-15 lg:gap-24 items-center group",
          isReversed && "lg:direction-rtl",
        )}
      >
        {/* Image Side */}
        <div
          className={cn(
            "relative w-full flex items-center justify-center",
            isReversed && "lg:order-2 lg:direction-ltr",
          )}
        >
          <div className="relative w-full max-w-sm aspect-square p-6">
            {/* Decorative blob behind image */}
            <div
              className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 rounded-full blur-lg opacity-15 pointer-events-none bg-linear-to-br",
                step.gradient,
              )}
            />
            <Image
              src={step.image}
              alt={step.title}
              fill
              className="object-contain drop-shadow-xl relative z-10 group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>

        {/* Content Side */}
        <div
          className={cn(
            "space-y-4",
            isReversed
              ? "lg:order-1 lg:direction-ltr lg:text-right lg:items-end"
              : "",
          )}
        >
          {/* Step Badge */}
          <div
            className={cn(
              "flex items-center gap-3",
              isReversed && "lg:justify-end",
            )}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-full bg-linear-to-br flex items-center justify-center text-white font-heading font-black text-lg shadow-sm",
                step.gradient,
                step.shadow,
              )}
            >
              {index + 1}
            </div>
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
              Step {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            {step.title}
          </h3>
          <p
            className={cn(
              "text-muted-foreground text-base leading-relaxed max-w-lg",
              isReversed && "lg:ml-auto",
            )}
          >
            {step.description}
          </p>

          {/* Icon Feature Pill */}
          <div
            className={cn(
              "inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-card border border-border/50 shadow-sm",
              isReversed && "lg:ml-auto",
            )}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center bg-linear-to-br text-white shadow-sm",
                step.gradient,
              )}
            >
              <Icon className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-semibold text-foreground">
              {step.title}
            </span>
          </div>
        </div>
      </div>
    </ScrollAnimation>
  );
};

const HowItWorks = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <DecorativeElements
        text="HOW IT WORKS"
        align="right"
        textClassName="lg:-right-80"
      />

      <Container className="relative z-10">
        <SectionTitle
          tag="How It Works"
          title="Your Journey to Transformation"
          subtitle="A seamless 4-step process designed to simplify your fitness journey and guarantee results."
          align="center"
          className="mb-12"
        />

        {/* Alternating Step Rows */}
        <div className="space-y-8 lg:space-y-12">
          {stepsData.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              isReversed={index % 2 !== 0}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HowItWorks;
