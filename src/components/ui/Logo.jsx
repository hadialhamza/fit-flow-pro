import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const Logo = ({ variant = "full", className }) => {
  const isIcon = variant === "icon";
  const logoSrc = isIcon ? "/logo_icon.png" : "/logo-full.png";

  return (
    <Link
      href="/"
      className={cn(
        "group relative flex items-center transition-transform duration-300 hover:scale-[1.02]",
        className,
      )}
      aria-label="FitFlow Pro Home"
    >
      <div className="relative shrink-0 flex items-center">
        <Image
          src={logoSrc}
          alt="FitFlow Pro"
          width={isIcon ? 48 : 200}
          height={48}
          unoptimized
          priority
          className={cn(
            "h-12 w-auto object-contain transition-transform group-hover:scale-105",
            isIcon ? "h-12" : "h-11",
          )}
        />
        <div className="absolute inset-0 -z-10 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
      </div>
    </Link>
  );
};

Logo.displayName = "Logo";

export default Logo;
