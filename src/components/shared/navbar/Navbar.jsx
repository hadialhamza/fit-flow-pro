import React from "react";

import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import NavLink from "@/components/ui/NavLink";
import ThemeToggle from "@/components/ui/ThemeToggle";

import HeaderWrapper from "./HeaderWrapper";
import MobileMenu from "./MobileMenu";
import UserDropdown from "./UserDropdown";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/features", label: "Features" },
  { href: "/exercises", label: "Exercises" },
  { href: "/community", label: "Community" },
  { href: "/performance-lab", label: "Performance Lab" },
];

const Navbar = () => {
  return (
    <HeaderWrapper>
      <Container className="flex items-center justify-between relative">
        {/* Left: Logo */}
        <div className="shrink-0 relative z-50">
          <Logo variant="standard" />
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/50 dark:bg-white/5 border border-border/70 dark:border-white/10 backdrop-blur-sm absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              className="py-2 px-5 font-semibold text-sm hover:bg-background/80 rounded-full"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="hidden lg:flex items-center gap-4 relative z-50">
          <ThemeToggle className="w-9 h-9 border border-border/60 dark:border-white/10 bg-secondary/60 dark:bg-white/5 dark:hover:bg-white/10" />
          <div className="h-6 w-0.5 bg-border dark:bg-white/10" />
          <UserDropdown />
        </div>

        {/* Mobile & Tablet Menus */}
        <MobileMenu navLinks={navLinks} />
      </Container>
    </HeaderWrapper>
  );
};

export default Navbar;
