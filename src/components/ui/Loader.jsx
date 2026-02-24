import React from "react";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

const Loader = ({
  fullScreen = false,
  text = "Loading",
  size = "md",
  className,
}) => {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32",
  };

  const logoScales = {
    sm: "scale-75",
    md: "scale-100",
    lg: "scale-110",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center space-y-5",
        fullScreen
          ? "fixed inset-0 z-100 bg-background/60 backdrop-blur-md"
          : "w-full py-12",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center",
          sizeClasses[size],
        )}
      >
        {/* Outer glowing orbit */}
        <div className="absolute inset-0 rounded-full border-t-[2.5px] border-r-[2.5px] border-primary/60 animate-[spin_1.5s_linear_infinite] shadow-[0_0_15px_rgba(0,0,0,0.1)] shadow-primary/20" />

        {/* Inner reverse rotating ring */}
        <div className="absolute inset-2.5 rounded-full border-b-[2.5px] border-l-[2.5px] border-accent/60 animate-[spin_2s_linear_infinite_reverse]" />

        {/* Subtle background glow pulsing */}
        <div className="absolute inset-4 rounded-full bg-primary/10 blur-xl animate-[pulse_2s_ease-in-out_infinite]" />

        {/* The Logo */}
        <div className="relative animate-[pulse_2s_ease-in-out_infinite] z-10 pointer-events-none opacity-90">
          <Logo
            variant="icon"
            className={cn(
              "m-0 transition-none hover:scale-100",
              logoScales[size],
            )}
          />
        </div>
      </div>

      {/* Sophisticated Text Animation */}
      {text && (
        <div className="flex items-center text-xs md:text-sm font-heading font-semibold tracking-widest text-foreground/70 uppercase">
          {text}
          <span className="inline-flex w-4 overflow-hidden ml-1 text-primary">
            <span className="animate-[bounce_1.4s_infinite_0s] mx-px">.</span>
            <span className="animate-[bounce_1.4s_infinite_0.2s] mx-px">.</span>
            <span className="animate-[bounce_1.4s_infinite_0.4s] mx-px">.</span>
          </span>
        </div>
      )}
    </div>
  );
};

export default Loader;
