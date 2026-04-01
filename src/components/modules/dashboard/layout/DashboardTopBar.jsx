"use client";

import React from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import UserDropdown from "@/app/(main)/_components/navbar/UserDropdown";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { NotificationCenter } from "./NotificationCenter";

const DashboardTopBar = ({ className, onMenuToggle }) => {
  const pathname = usePathname();

  const getTitle = (path) => {
    if (path === "/dashboard") return "Dashboard Overview";

    const segments = path.split("/").filter(Boolean);

    // Dynamic handling for Admin routes
    if (segments.includes("admin")) {
      const last = segments[segments.length - 1];
      if (last === "admin") return "Admin Control Panel";
      return `Admin: ${last.charAt(0).toUpperCase() + last.slice(1).replace(/-/g, " ")}`;
    }

    // Dynamic handling for Trainer routes
    if (segments.includes("trainer")) {
      const last = segments[segments.length - 1];
      if (last === "trainer") return "Trainer Dashboard";
      return `Trainer: ${last.charAt(0).toUpperCase() + last.slice(1).replace(/-/g, " ")}`;
    }

    // Map for primary user routes
    const routeTitles = {
      workouts: "Workouts & Programs",
      nutrition: "Nutrition Tracking",
      performance: "Performance Analytics",
      goals: "Fitness Goals",
      lifestyle: "Lifestyle & Habits",
      achievements: "Achievements System",
      exercises: "Exercise Library",
      settings: "Account Settings",
      profile: "Your Profile",
    };

    for (const segment of segments) {
      if (routeTitles[segment]) return routeTitles[segment];
    }

    // Default fallback: Capitalize the last part of the path
    const lastPart = segments[segments.length - 1];
    return lastPart
      ? lastPart.charAt(0).toUpperCase() + lastPart.slice(1).replace(/-/g, " ")
      : "Dashboard";
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 w-full items-center gap-4 bg-background/80 px-6 backdrop-blur-sm border-b border-border/50",
        className,
      )}
    >
      {/* Mobile Menu Trigger */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onMenuToggle}
        aria-label="Toggle Sidebar"
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle Menu</span>
      </Button>

      {/* Mobile Logo */}
      <Logo variant="icon" className="md:hidden ms-2" />

      {/* Breadcrumb / Title */}
      <div className="hidden md:flex items-center gap-2">
        <h1 className="text-xl font-bold tracking-tight">
          {getTitle(pathname)}
        </h1>
      </div>

      <div className="flex flex-1 items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        {/* Notification Center */}
        <NotificationCenter />

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Profile Avatar */}
        <div className="relative">
          <UserDropdown />
        </div>
      </div>
    </header>
  );
};

export default DashboardTopBar;
