"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const NavLink = ({
  href,
  children,
  className,
  activeClassName,
  icon: Icon,
  showIndicator = true,
  ...props
}) => {
  const pathname = usePathname();

  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        "relative flex items-center gap-2 py-2 px-3 text-sm font-medium transition-colors duration-300 rounded-lg group",
        isActive
          ? "text-primary bg-primary/5 dark:bg-white/10"
          : "text-muted-foreground dark:text-white/80 hover:text-foreground dark:hover:text-white hover:bg-secondary/50 dark:hover:bg-white/10",
        activeClassName && isActive ? activeClassName : "",
        className,
      )}
      {...props}
    >
      {/* Optional Icon */}
      {Icon && (
        <Icon
          className={cn(
            "w-4 h-4 transition-transform group-hover:scale-110",
            isActive ? "text-primary" : "text-muted-foreground",
          )}
        />
      )}

      {/* Text Content */}
      <span className="relative z-10">{children}</span>

      {/* Active Indicator Animation */}
      {isActive && showIndicator && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full mx-3"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}
    </Link>
  );
};

NavLink.displayName = "NavLink";

export default NavLink;
