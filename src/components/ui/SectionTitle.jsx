"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const SectionTitle = ({
  title,
  subtitle,
  tag, // Badge
  align = "center", // left | center | right
  className,
  titleClassName,
  subtitleClassName,
}) => {
  // Alignment
  const alignmentClass = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  // Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className={cn(
        "flex flex-col max-w-3xl mb-10",
        alignmentClass[align],
        className,
      )}
    >
      {/* Badge */}
      {tag && (
        <motion.div
          variants={itemVariants}
          className="relative inline-block mb-2.5 px-8 py-1.5 text-xs font-semibold tracking-widest md:tracking-[0.15em] text-white uppercase bg-[url('/brush-stroke.png')] bg-size-[100%_100%] bg-no-repeat bg-center"
        >
          {tag}
        </motion.div>
      )}

      {/* Main Title */}
      <motion.h2
        variants={itemVariants}
        className={cn(
          "text-4xl md:text-[2.5rem] font-bold tracking-tight text-foreground leading-[1.1] md:leading-[1.15]",
          titleClassName,
        )}
      >
        {title}
      </motion.h2>

      {/* Subtitle / Description */}
      {subtitle && (
        <motion.p
          variants={itemVariants}
          className={cn(
            "mt-2.5 text-sm md:text-base text-muted-foreground leading-relaxed max-w-[90%]",
            subtitleClassName,
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};

// Debugging Display Name
SectionTitle.displayName = "SectionTitle";

export default SectionTitle;
