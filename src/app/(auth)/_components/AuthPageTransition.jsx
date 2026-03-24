"use client";

import { motion } from "motion/react";

export default function AuthPageTransition({ children, direction = "x", distance = 50 }) {
  const initial = direction === "x" ? { opacity: 0, x: distance } : { opacity: 0, y: distance };
  const animate = direction === "x" ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      animate={animate}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
