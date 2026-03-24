"use client";

import React from "react";
import Image from "next/image";
import { Search, Bell, Menu } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import UserDropdown from "@/app/(main)/_components/navbar/UserDropdown";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ui/ThemeToggle";

const DashboardTopBar = ({ className, onMenuToggle }) => {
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
        <h1 className="text-xl font-bold tracking-tight">Dashboard Overview</h1>
      </div>

      <div className="flex flex-1 items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
        {/* Search */}
        <form
          className="ml-auto flex-1 sm:flex-initial"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              className="flex h-9 w-full sm:w-75 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pl-8"
            />
          </div>
        </form>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative group"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5 group-hover:text-primary transition-colors" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <span className="sr-only">Notifications</span>
        </Button>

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
