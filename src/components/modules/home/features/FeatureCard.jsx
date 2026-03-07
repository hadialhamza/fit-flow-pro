"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Dumbbell,
  Utensils,
  PlayCircle,
  Droplet,
  Trophy,
  Sparkles,
} from "lucide-react";

const iconsMap = {
  feature1: Dumbbell,
  feature2: Utensils,
  feature3: PlayCircle,
  feature4: Droplet,
  feature5: Trophy,
  feature6: Sparkles,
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

const FeatureCard = ({ title, description, iconName, bgImage, iconColor }) => {
  const Icon = iconsMap[iconName] || Dumbbell;

  return (
    <motion.div
      className="group relative w-full max-w-85 aspect-[1.1/1] mx-auto cursor-pointer mt-10"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {/* Hover Reveal Image — rises from below, floats above the card */}
      <motion.div
        className="absolute -top-77.5 left-1/2 -translate-x-1/2 w-100 h-75 pointer-events-none z-40"
        variants={imageVariants}
      >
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

      {/* Background Hexagon — muted by default, primary on hover */}
      <div
        className="absolute w-10/12 h-10/12 -right-5 top-1/2 -translate-y-1/2 bg-border/60 group-hover:bg-primary transition-colors duration-300"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
      />

      {/* Main Hexagon */}
      <div
        className="absolute inset-0 bg-background z-10 flex flex-col items-center justify-center p-6 text-center overflow-hidden"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
      >
        <div className="flex flex-col items-center">
          <h3 className="text-xl font-bold text-foreground mb-2 mt-4 max-w-40">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-55">
            {description}
          </p>
        </div>
      </div>

      {/* Floating Icon Circle — dynamic color per card */}
      <div
        className={`absolute top-[10%] left-6 -translate-x-6 w-19 h-19 rounded-full flex items-center justify-center z-30 shadow-md group-hover:scale-110 transition-transform duration-300 ${iconColor ?? "bg-primary"}`}
      >
        <div className="w-14 h-14 rounded-full border-2 border-white/60 flex items-center justify-center">
          <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
        </div>
      </div>
    </motion.div>
  );
};

export default FeatureCard;
