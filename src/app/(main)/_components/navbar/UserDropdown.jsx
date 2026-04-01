"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  LogOut,
  Settings,
  LayoutDashboard,
  ChevronDown,
  LogIn,
} from "lucide-react";
import { customToast } from "@/components/ui/customToast";
import { useUser, useLogout } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";

const UserDropdown = () => {
  const { data: user, isLoading } = useUser();
  const { mutateAsync: logoutMutation } = useLogout();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);



  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      setIsOpen(false);
      await logoutMutation();
      customToast.success(
        "Logged Out",
        "You have been logged out successfully.",
      );
      router.push("/login");
    } catch (error) {
      customToast.error("Logout Failed", "Please try again.");
    }
  };

  const getDashboardRoute = () => {
    if (user?.role === "admin") return "/dashboard/admin";
    if (user?.role === "trainer") return "/dashboard/trainer";
    return "/dashboard";
  };

  // If loading session or not mounted yet, show a skeleton
  if (!mounted || isLoading) {
    return (
      <div className="w-22 h-9 rounded-full bg-secondary/80 animate-pulse border border-border/60"></div>
    );
  }


  // If not logged in, show login button
  if (!user) {
    return (
      <Link href="/login">
        <Button size="sm" className="rounded-full" icon={<LogIn />}>
          Log in
        </Button>
      </Link>
    );
  }

  // User Dropdown UI
  return (
    <div className="relative z-50" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 pr-3 pl-1 py-1 bg-secondary/50 dark:bg-white/5 hover:bg-secondary/80 dark:hover:bg-white/10 border border-border/80 dark:border-white/10 rounded-full transition-all duration-300"
      >
        <div className="w-7 h-7 bg-primary text-primary-foreground flex items-center justify-center rounded-full font-bold text-xs shadow-md overflow-hidden">
          {user.profilePicture ? (
            <Image
              src={user.profilePicture}
              alt={user.name}
              width={28}
              height={28}
              className="w-full h-full object-cover"
            />
          ) : (
            user.name?.charAt(0).toUpperCase() || "U"
          )}
        </div>
        <span className="text-sm font-medium pr-1 text-foreground dark:text-white hidden sm:block">
          {user.name?.split(" ")[0] || "User"}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground dark:text-white/70" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-0 mt-3 w-56 rounded-2xl bg-background border border-border/60 shadow-sm overflow-hidden"
          >
            {/* User Info Header */}
            <div className="px-4 py-4 bg-secondary/80 border-b border-border/50 flex flex-col items-center text-center gap-2">
              <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center rounded-full font-bold text-lg shadow-lg overflow-hidden mb-1">
                {user.profilePicture ? (
                  <Image
                    src={user.profilePicture}
                    alt={user.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user.name?.charAt(0).toUpperCase() || "U"
                )}
              </div>
              <div className="flex flex-col items-center w-full">
                <p className="text-sm font-black truncate text-foreground w-full">
                  {user.name}
                </p>
                <p className="text-[11px] text-muted-foreground truncate w-full">
                  {user.email}
                </p>
              </div>
              <div className="mt-1 inline-block px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                <p className="text-[10px] uppercase font-bold text-primary tracking-widest">
                  {user.role || "User"}
                </p>
              </div>
            </div>

            {/* Menu Links */}
            <div className="p-2 flex flex-col gap-1">
              <Link
                href={getDashboardRoute()}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 text-primary" />
                Dashboard
              </Link>
              <Link
                href="/dashboard/profile"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors"
              >
                <User className="w-4 h-4 text-blue-500" />
                Profile
              </Link>
              <Link
                href="/dashboard/settings"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors"
              >
                <Settings className="w-4 h-4 text-purple-500" />
                Settings
              </Link>

              <div className="h-px bg-border/60 my-1 mx-2" />

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full text-left px-3 py-2 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-500/10 rounded-xl transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Log out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserDropdown;
