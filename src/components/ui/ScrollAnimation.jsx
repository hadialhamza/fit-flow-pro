"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A global reusable scroll animation component using framer motion.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Elements to animate
 * @param {"up" | "down" | "left" | "right" | "scale"} [props.direction="up"] - Animation entry direction
 * @param {number} [props.delay=0] - Delay before animation starts (in seconds)
 * @param {number} [props.duration=0.6] - Animation duration (in seconds)
 * @param {string} [props.className] - Additional wrapper classes
 * @param {number} [props.staggerChildren] - Delay between animating children elements (if used on a container)
 * @param {boolean} [props.once=true] - Whether to animate only once
 */
const ScrollAnimation = ({
  children,
  direction = "up",
  delay = 0,
  duration = 0.8,
  className,
  staggerChildren,
  once = true,
}) => {
  const transitionSettings = { type: "spring", stiffness: 100, damping: 13 };

  const getVariants = () => {
    switch (direction) {
      case "left":
        return {
          hidden: { opacity: 0, x: -100 },
          visible: { opacity: 1, x: 0, transition: transitionSettings },
        };
      case "right":
        return {
          hidden: { opacity: 0, x: 100 },
          visible: { opacity: 1, x: 0, transition: transitionSettings },
        };
      case "down":
        return {
          hidden: { opacity: 0, y: -60 },
          visible: { opacity: 1, y: 0, transition: transitionSettings },
        };
      case "scale":
        return {
          hidden: { opacity: 0, scale: 0.95 },
          visible: { opacity: 1, scale: 1, transition: transitionSettings },
        };
      case "up":
      default:
        return {
          hidden: { opacity: 0, y: 60 },
          visible: { opacity: 1, y: 0, transition: transitionSettings },
        };
    }
  };

  const itemVariants = getVariants();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerChildren || 0,
        delayChildren: delay,
      },
    },
  };

  // If stagger is applied, we treat this wrapper as the container and its direct Framer Motion children as items
  if (staggerChildren) {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.1, margin: "0px" }}
        variants={containerVariants}
        className={cn(className)}
      >
        {React.Children.map(children, (child) => {
          if (!React.isValidElement(child)) return child;

          return (
            <motion.div variants={itemVariants} className="w-full">
              {child}
            </motion.div>
          );
        })}
      </motion.div>
    );
  }

  // Default behavior for a single element
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.1, margin: "0px" }}
      variants={itemVariants}
      transition={{ ...transitionSettings, delay }}
      className={cn("w-full h-full relative", className)}
    >
      {children}
    </motion.div>
  );
};

export default ScrollAnimation;
