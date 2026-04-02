"use client";

import React, { useState } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const InputGroup = React.forwardRef(
  (
    {
      label,
      error, // Validation Error Message
      icon, // Icon
      iconPlacement = "left", // "left" | "right"
      iconClassName, // Custom class for icon
      type = "text",
      className,
      containerClassName,
      placeholder,
      helperText,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    // Password toggle logic
    const isPassword = type === "password";
    const inputType = isPassword ? (showPassword ? "text" : "password") : type;

    return (
      <div className={cn("w-full space-y-1.5", containerClassName)}>
        {/* Label with Animation */}
        {label && (
          <motion.label
            initial={{ opacity: 0.8 }}
            animate={{
              opacity: isFocused ? 1 : 0.8,
              x: isFocused ? 2 : 0, // Label moves slightly right when focused
              color: isFocused ? "var(--primary)" : "var(--foreground)",
            }}
            transition={{ duration: 0.2 }}
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
          </motion.label>
        )}

        <div className="relative group">
          {/* Icon */}
          {icon && (
            <div
              className={cn(
                "absolute top-1/2 -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within:text-primary z-10 pointer-events-none",
                iconPlacement === "right" ? "right-3" : "left-3",
                iconClassName
              )}
            >
              {React.isValidElement(icon)
                ? React.cloneElement(icon, { className: cn("h-4 w-4", icon.props.className) })
                : React.createElement(icon, { className: "h-4 w-4" })
              }
            </div>
          )}

          {/* The Input Field */}
          <motion.input
            ref={ref}
            type={inputType}
            className={cn(
              "flex h-11 w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-all duration-200",
              "placeholder:text-muted-foreground/50",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary",
              "disabled:cursor-not-allowed disabled:opacity-50",
              icon && iconPlacement === "left" ? "pl-10" : "",
              icon && iconPlacement === "right" ? "pr-10" : "",
              error ? "border-red-500 focus-visible:ring-red-500/50" : "", // Error state
              className,
            )}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            animate={error ? { x: [-2, 2, -2, 2, 0] } : { x: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            {...props}
          />

          {/* Password Toggle Button */}
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 transition-transform hover:scale-110" />
              ) : (
                <Eye className="h-4 w-4 transition-transform hover:scale-110" />
              )}
            </button>
          )}
        </div>

        {/* Error Message Animated Slide In */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1"
            >
              <AlertCircle className="h-3 w-3" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Helper Text If no error */}
        {!error && helperText && (
          <p className="text-[0.8rem] text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  },
);

InputGroup.displayName = "InputGroup";

export default InputGroup;
