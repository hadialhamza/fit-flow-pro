"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const HeaderWrapper = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    // Initial check
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-header",
        isScrolled
          ? "bg-background/90 backdrop-blur-sm border-b border-border/40 shadow-sm py-3"
          : "dark bg-transparent border-b border-transparent py-5 lg:py-6 text-foreground",
      )}
    >
      {children}
    </header>
  );
};

export default HeaderWrapper;
