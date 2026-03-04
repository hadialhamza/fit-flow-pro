"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const SectionTitle = ({
  title,
  subtitle,
  tag, // Badge
  tagIcon,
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
        <motion.span
          variants={itemVariants}
          className="inline-flex items-center gap-2 mb-3 px-3 py-1 text-xs font-bold tracking-wider text-primary uppercase bg-primary/10 rounded-full border border-primary/20"
        >
          {tagIcon && tagIcon}
          {tag}
        </motion.span>
      )}

      {/* Main Title */}
      <motion.h2
        variants={itemVariants}
        className={cn(
          "text-3xl md:text-4xl font-heading font-bold tracking-tight text-foreground",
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
            "mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl",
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
