"use client";

import React from "react";
import { cva } from "class-variance-authority";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Card Variants
const cardVariants = cva(
  "relative w-full rounded-2xl transition-all duration-300 overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-background border border-border shadow-sm hover:shadow-md",
        outline:
          "bg-transparent border-2 border-border hover:border-primary/50",
        glass:
          "bg-white/10 dark:bg-black/10 backdrop-blur-md border border-white/20 shadow-sm",
        flat: "bg-secondary/50 border-none shadow-none",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "md",
    },
  },
);

const Card = React.forwardRef(
  (
    { children, variant, padding, className, hoverEffect = true, ...props },
    ref,
  ) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={cn(
          cardVariants({ variant, padding }),
          hoverEffect && "hover:-translate-y-1 hover:shadow-md",
          className,
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

// --- Sub Components ---

const CardHeader = ({ children, className }) => (
  <div className={cn("flex flex-col space-y-1.5 mb-4", className)}>
    {children}
  </div>
);

const CardTitle = ({ children, className }) => (
  <h3
    className={cn(
      "text-xl font-heading font-bold leading-none tracking-tight text-foreground",
      className,
    )}
  >
    {children}
  </h3>
);

const CardDescription = ({ children, className }) => (
  <p className={cn("text-sm text-muted-foreground leading-relaxed", className)}>
    {children}
  </p>
);

const CardContent = ({ children, className }) => (
  <div className={cn("relative z-10", className)}>{children}</div>
);

const CardFooter = ({ children, className }) => (
  <div
    className={cn(
      "flex items-center pt-4 mt-4 border-t border-border/50",
      className,
    )}
  >
    {children}
  </div>
);

// Display Names for Debugging
Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardTitle.displayName = "CardTitle";
CardDescription.displayName = "CardDescription";
CardContent.displayName = "CardContent";
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
