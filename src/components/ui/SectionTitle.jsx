import React from "react";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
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

  return (
    <ScrollAnimation
      direction="up"
      staggerChildren={0.15}
      className={cn(
        "flex flex-col max-w-3xl mb-10 w-full",
        alignmentClass[align],
        className,
      )}
    >
      {/* Badge */}
      {tag && (
        <div className="relative inline-block px-8 py-1.5 text-xs font-semibold tracking-widest md:tracking-[0.15em] text-white uppercase bg-[url('/brush-stroke.png')] bg-size-[100%_100%] bg-no-repeat bg-center">
          {tag}
        </div>
      )}

      {/* Main Title */}
      <h2
        className={cn(
          "my-2 text-4xl md:text-[2.5rem] font-bold tracking-tight text-foreground lg:leading-tight",
          titleClassName,
        )}
      >
        {title}
      </h2>

      {/* Subtitle / Description */}
      {subtitle && (
        <p
          className={cn(
            "text-sm md:text-base text-muted-foreground leading-relaxed max-w-[90%]",
            align === "center" && "mx-auto",
            align === "right" && "ml-auto",
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      )}
    </ScrollAnimation>
  );
};

// Debugging Display Name
SectionTitle.displayName = "SectionTitle";

export default SectionTitle;
