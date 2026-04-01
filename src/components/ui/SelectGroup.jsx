"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Custom Dropdown / Select Component matching the project's premium design
 * 
 * @param {Object} props
 * @param {string} props.label - Label for the dropdown
 * @param {string} props.value - Selected value
 * @param {Function} props.onChange - Handler for value change
 * @param {Array<{label: string, value: any, icon?: React.ReactNode}>} props.options - List of options
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.error - Error message
 * @param {React.ReactNode} props.icon - Leading icon
 */
const SelectGroup = ({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  error,
  icon,
  className,
  containerClassName,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    if (disabled) return;
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className={cn("w-full space-y-1.5", containerClassName)} ref={dropdownRef}>
      {/* Label */}
      {label && (
        <label className="text-sm font-medium text-foreground/80 lowercase first-letter:uppercase block mb-1">
          {label}
        </label>
      )}

      <div className="relative group">
        {/* Trigger Button */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex h-11 w-full items-center justify-between rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-all duration-200 outline-none",
            "hover:border-primary/50 hover:bg-secondary/10",
            isOpen ? "ring-2 ring-primary/50 border-primary" : "",
            error ? "border-red-500 ring-red-500/20" : "",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
            className
          )}
        >
          <div className="flex items-center gap-3 truncate">
            {/* Leading Icon */}
            {icon && (
              <span className={cn(
                "text-muted-foreground group-hover:text-primary transition-colors",
                isOpen && "text-primary"
              )}>
                {React.isValidElement(icon)
                  ? React.cloneElement(icon, { size: 18 })
                  : React.createElement(icon, { size: 18 })}
              </span>
            )}
            
            <span className={cn(
              "truncate",
              !selectedOption ? "text-muted-foreground/50" : "text-foreground font-medium"
            )}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          </div>

          <ChevronDown className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-200",
            isOpen ? "rotate-180 text-primary" : "rotate-0"
          )} />
        </button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 5, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-0 right-0 z-50 overflow-hidden rounded-xl border border-border bg-background/95 backdrop-blur-md shadow-sm"
            >
              <div className="p-1 max-h-60 overflow-y-auto thin-scrollbar min-w-30">
                {options.length > 0 ? (
                  options.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleSelect(option.value)}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg transition-all text-left mb-0.5 last:mb-0",
                        String(value) === String(option.value)
                          ? "bg-primary text-primary-foreground font-semibold pr-4"
                          : "text-foreground hover:bg-secondary/80 hover:pl-4"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {option.icon && (
                          <span className={String(value) === String(option.value) ? "text-primary-foreground" : "text-primary"}>
                            {option.icon}
                          </span>
                        )}
                        <span>{option.label}</span>
                      </div>
                      
                      {String(value) === String(option.value) && (
                        <motion.div 
                          layoutId="active-dot" 
                          className="w-1.5 h-1.5 rounded-full bg-primary-foreground shadow-sm ml-2" 
                        />
                      )}
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-4 text-sm text-center text-muted-foreground italic">
                    No options available
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Error Message */}
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1 ml-1"
          >
            <AlertCircle className="h-3 w-3" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SelectGroup;
