"use client";

import Image from "next/image";
import { motion } from "motion/react";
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
    y: 0,
    transition: {
      type: "spring",
      stiffness: 280,
      damping: 10,
    },
  },
};

// Hex card lifts slightly
const hexVariants = {
  rest: { y: 0 },
  hover: {
    y: -4,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

// Shadow offset
const shadowVariants = {
  rest: { x: 0, y: 0 },
  hover: {
    x: 10,
    y: 10,
    transition: { duration: 0.5, ease: "easeInOut" },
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

const FeatureCard = ({ title, description, iconName, bgImage }) => {
  const Icon = iconsMap[iconName] || Activity;

  return (
    <motion.div
      className="relative w-full max-w-[340px] aspect-[1.1/1] mx-auto cursor-pointer mt-10"
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {/* Hover Reveal Image — rises from below, floats above the card */}
      <motion.div
        className="absolute -top-[310px] left-1/2 -translate-x-1/2 w-[400px] h-[300px] pointer-events-none z-40"
        variants={imageVariants}
      >
        {/* Backdrop for transparent SVGs */}
        <div className="absolute inset-0 bg-primary/50 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]" />
        <div className="relative w-full h-full p-4">
          <Image
            src={bgImage}
            alt={title || "Feature Image"}
            fill
            className="object-contain p-3 drop-shadow-md"
          />
        </div>
      </motion.div>

      {/* Background Hexagon (Shadow) */}
      <motion.div
        className="absolute inset-0 bg-[#E8E8E8]/60"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
        variants={shadowVariants}
      />

      {/* Main White Hexagon */}
      <motion.div
        className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center p-6 text-center overflow-hidden"
        style={{
          clipPath:
            "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        }}
        variants={hexVariants}
      >
        <div className="flex flex-col items-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2 mt-4">
            {title}
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
            {description}
          </p>
        </div>
      </motion.div>

      {/* Floating Icon Circle */}
      <motion.div
        className="absolute top-[15%] left-0 -translate-x-4 w-[84px] h-[84px] bg-primary rounded-full flex items-center justify-center z-30 shadow-lg border-[3px] border-primary/20"
        variants={iconVariants}
      >
        <div className="w-16 h-16 rounded-full border-2 border-white/60 flex items-center justify-center">
          <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FeatureCard;
