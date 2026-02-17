import React from "react";
import { cn } from "@/lib/utils";

const Container = ({ children, className, fluid = false }) => {
  return (
    <div
      className={cn(
        // Base Styles
        "mx-auto w-full px-4 md:px-8",

        // Max Width Logic
        fluid ? "max-w-full" : "max-w-7xl",

        // Custom Class Merge
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Container;
