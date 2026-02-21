"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Container from "@/components/ui/Container";
import NavLink from "@/components/ui/NavLink";
import { Button } from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

const MobileMenu = ({ navLinks }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Variant for staggered link animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 },
  };

  return (
    <>
      <div className="flex items-center gap-3 lg:hidden">
        <ThemeToggle className="w-9 h-9" />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-50 p-2 text-foreground focus:outline-none bg-background/50 hover:bg-secondary/80 rounded-xl transition-all duration-300 backdrop-blur-md border border-border/50 shadow-sm"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <X className="w-5 h-5 text-primary" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 right-0 lg:hidden overflow-hidden bg-background/95 backdrop-blur-3xl border-b border-border/40 shadow-2xl z-40 origin-top"
          >
            <Container className="py-8 space-y-6 max-h-[calc(100vh-80px)] overflow-y-auto flex flex-col hide-scrollbar">
              <motion.nav
                className="flex flex-col gap-2 flex-1"
                variants={containerVariants}
                initial="hidden"
                animate="show"
              >
                {navLinks.map((link) => (
                  <motion.div key={link.href} variants={itemVariants}>
                    <NavLink
                      href={link.href}
                      className="w-full justify-start text-lg py-4 border-b border-border/30 rounded-none px-2 font-semibold"
                      showIndicator={false}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </motion.nav>

              <motion.div
                className="pt-6 flex flex-col gap-4 pb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <Link
                  href="/login"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  <Button className="w-full">Log in</Button>
                </Link>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileMenu;
