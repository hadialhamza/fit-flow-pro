"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

// 1. Variants Configuration
const buttonVariants = cva(
  "relative inline-flex items-center justify-center font-bold tracking-wide rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-md border border-transparent",
        outline:
          "bg-transparent border-2 border-primary text-primary hover:text-white",
        ghost:
          "bg-transparent text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800",
        danger: "bg-red-600 text-white shadow-md",
        white:
          "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

// 2. Button Component
const Button = React.forwardRef(
  (
    {
      children,
      className,
      variant,
      size,
      icon,
      iconPlacement = "right",
      isLoading = false,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isPrimary = variant === "primary" || !variant;

    return (
      <motion.button
        ref={ref}
        initial="initial"
        whileHover="hover"
        whileTap={{ scale: 1 }}
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.02 },
        }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || isLoading}
        {...props}
      >
        {/* Loading Spinner */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="mr-2"
          >
            <Loader2 className="w-4 h-4" />
          </motion.div>
        )}

        {/* Left Icon */}
        {!isLoading &&
          icon &&
          iconPlacement === "left" &&
          (React.isValidElement(icon)
            ? React.cloneElement(icon, {
                className: cn("w-5 h-5 mr-2", icon.props.className),
              })
            : React.createElement(icon, { className: "w-5 h-5 mr-2" }))}

        {/* Text Content */}
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>

        {/* Right Icon (Slide Effect) */}
        {!isLoading && icon && iconPlacement === "right" && (
          <motion.div
            variants={{
              initial: { x: 0 },
              hover: { x: 4 },
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {React.isValidElement(icon)
              ? React.cloneElement(icon, {
                  className: cn("w-5 h-5 ml-2", icon.props.className),
                })
              : React.createElement(icon, { className: "w-5 h-5 ml-2" })}
          </motion.div>
        )}

        {/* Shine Effect */}
        {isPrimary && !isLoading && !disabled && (
          <span className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none -z-10">
            <motion.div
              variants={{
                initial: {
                  x: "-100%",
                  opacity: 0,
                  transition: { duration: 0 },
                },
                hover: {
                  x: "100%",
                  opacity: 1,
                  transition: { duration: 0.4, ease: "easeInOut" },
                },
              }}
              className="absolute inset-0 z-0 bg-linear-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg]"
            />
          </span>
        )}

        {/* Outline Fill Effect */}
        {variant === "outline" && (
          <span className="absolute -inset-0.5 overflow-hidden rounded-xl pointer-events-none -z-10">
            <motion.div
              className="absolute inset-0 bg-primary"
              variants={{
                initial: { scaleX: 0 },
                hover: { scaleX: 1 },
              }}
              transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
              style={{ originX: 0 }}
            />
          </span>
        )}
      </motion.button>
    );
  },
);

// Debugging name set
Button.displayName = "Button";

export { Button, buttonVariants };
