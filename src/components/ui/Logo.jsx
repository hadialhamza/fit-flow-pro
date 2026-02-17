import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const Logo = ({
  variant = "standard", // icon | standard | full
  className,
}) => {
  const showTitle = variant === "standard" || variant === "full";
  const showSlogan = variant === "full";

  const iconSize = variant === "icon" ? 40 : 36;

  return (
    <Link
      href="/"
      className={cn(
        "group relative flex items-center gap-2.5 transition-transform duration-300 hover:scale-[1.02]",
        className,
      )}
      aria-label="FitFlow Pro Home"
    >
      {/* Icon */}
      <div className="relative shrink-0">
        <Image
          src="/logo_icon.png"
          alt="FitFlow Pro Brand Icon"
          width={iconSize}
          height={iconSize}
          quality={100}
          priority
          className="h-auto w-auto object-contain transition-transform group-hover:rotate-[-5deg]"
        />
        {/* Subtle glow effect behind the icon on hover */}
        <div className="absolute inset-0 -z-10 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
      </div>

      {/* Text Content */}
      {showTitle && (
        <div className="flex flex-col leading-none">
          {/* Main Title */}
          <span
            className={cn(
              "font-heading font-bold tracking-tight text-foreground transition-colors",
              variant === "full" ? "text-2xl" : "text-xl",
            )}
          >
            FitFlow
            <span className="text-accent ml-0.5">Pro</span>
          </span>

          {/* Slogan */}
          {showSlogan && (
            <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-widest text-muted-foreground">
              Elevate Your Fitness
            </span>
          )}
        </div>
      )}
    </Link>
  );
};

Logo.displayName = "Logo";

export default Logo;
