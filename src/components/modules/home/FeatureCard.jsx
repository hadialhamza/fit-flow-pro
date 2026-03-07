"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  Dumbbell,
  HeartPulse,
  Activity,
  Trophy,
  Apple,
  Timer,
} from "lucide-react";

const iconsMap = {
  feature1: Activity,
  feature2: Dumbbell,
  feature3: HeartPulse,
  feature4: Trophy,
  feature5: Apple,
  feature6: Timer,
};

// Image rises from below the card on hover with spring
const imageVariants = {
  rest: {
    opacity: 0,
    y: 50,
  },
  hover: {
    opacity: 1,
    y: -5,
    transition: {
      type: "spring",
      stiffness: 280,
      damping: 10,
    },
  },
};

// Shadow hex: only color changes on hover, no translate
const shadowVariants = {
  rest: {
    backgroundColor: "rgba(232, 232, 232, 0.6)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
  hover: {
    backgroundColor: "var(--color-primary)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

// Icon subtle scale
const iconVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.12,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

const FeatureCard = ({ title, description, iconName, bgImage, gradient }) => {
  const Icon = iconsMap[iconName] || Activity;

  return (
    <motion.div
      className="relative w-full max-w-85 aspect-[1.1/1] mx-auto cursor-pointer mt-10"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {/* Hover Reveal Image — rises from below, floats above the card */}
      <motion.div
        className="absolute -top-77.5 left-1/2 -translate-x-1/2 w-100 h-75 pointer-events-none z-40"
        variants={imageVariants}
      >
        {/* Backdrop for transparent SVGs */}
        <div className="absolute inset-0 bg-muted rounded-4xl border border-border" />
        <div className="relative w-full h-full">
          <Image
            src={bgImage}
            alt={title || "Feature Image"}
            fill
            className="object-contain drop-shadow-md"
          />
        </div>
      </motion.div>

      {/* Background Hexagon (Shadow) — 80% size, fixed right-10px */}
      <motion.div
        className="absolute w-10/12 h-10/12 -right-5 top-1/2 -translate-y-1/2"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
        variants={shadowVariants}
      />

      {/* Main Hexagon — bg-card for dark mode, static gradient overlay */}
      <div
        className="absolute inset-0 bg-background z-10 flex flex-col items-center justify-center p-6 text-center overflow-hidden"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
      >
        {/* <div
          className={cn(
            "absolute inset-0 bg-linear-to-br pointer-events-none ",
            gradient,
          )}
        /> */}
        <div className="relative flex flex-col items-center">
          <h3 className="text-xl font-bold text-foreground mb-2 mt-4">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-50">
            {description}
          </p>
        </div>
      </div>

      {/* Floating Icon Circle */}
      <div
        className="absolute top-[10%] left-4 -translate-x-4 w-21 h-21 bg-primary rounded-full flex items-center justify-center z-30 shadow-md hover:scale-105 transition-transform duration-300"
        // variants={iconVariants}
      >
        <div className="w-16 h-16 rounded-full border-2 border-white/60 flex items-center justify-center">
          <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
        </div>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
