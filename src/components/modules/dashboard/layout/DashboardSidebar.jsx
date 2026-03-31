"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/components/ui/Logo";
import { usePathname, useRouter } from "next/navigation";
import { useUser, useLogout } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  Dumbbell,
  UtensilsCrossed,
  Users,
  Settings,
  LogOut,
  Target,
  User,
  ShieldCheck,
  Trophy,
  UserCheck,
  Activity,
  LayoutTemplate,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard, active: true },
  {
    name: "Workouts",
    href: "/dashboard/workouts",
    icon: Dumbbell,
    active: true,
  },
  {
    name: "Nutrition",
    href: "/dashboard/nutrition",
    icon: UtensilsCrossed,
    active: true,
  },
  {
    name: "Exercises",
    href: "/dashboard/exercises",
    icon: Dumbbell,
    active: true,
  },
  { name: "Goals", href: "/dashboard/goals", icon: Target, active: true },
  {
    name: "Community",
    href: "/community",
    icon: Users,
    active: true,
  },
  {
    name: "My Coach",
    href: "/dashboard/trainer",
    icon: UserCheck,
    active: true,
  },
  {
    name: "Lifestyle",
    href: "/dashboard/lifestyle",
    icon: Activity,
    active: true,
  },
  {
    name: "Achievements",
    href: "/dashboard/achievements",
    icon: Trophy,
    active: true,
  },
  {
    name: "Performance",
    href: "/dashboard/performance",
    icon: BarChart3,
    active: true,
  },
];

const DashboardSidebar = ({ className }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { data: user } = useUser();
  const { mutateAsync: logout } = useLogout();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col h-full border-r border-border/50 bg-background/95 backdrop-blur-xl",
        className,
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center border-b border-border/50 px-6">
        <Logo variant="standard" />
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="flex flex-col gap-1">
          {user?.role === "user" &&
            navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.active ? item.href : "#"}
                  aria-current={isActive ? "page" : undefined}
                  onClick={!item.active ? (e) => e.preventDefault() : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors relative group",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : item.active
                        ? "text-muted-foreground hover:bg-muted hover:text-foreground"
                        : "text-muted-foreground/50 cursor-not-allowed",
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute inset-y-0 left-0 w-1 bg-primary rounded-r-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                  {!item.active && (
                    <span className="ml-auto text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full">
                      Soon
                    </span>
                  )}
                </Link>
              );
            })}

          {user?.role === "trainer" && (
            <div className="space-y-1">
              <div className="px-3 mb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
                  Trainer Console
                </span>
              </div>
              <Link
                href="/dashboard/trainer"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/trainer"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Coach Command</span>
              </Link>
              <Link
                href="/dashboard/trainer/clients"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/trainer/clients"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Users className="h-4 w-4" />
                <span>My Clients</span>
              </Link>
            </div>
          )}

          {user?.role === "admin" && (
            <div className="space-y-1">
              <div className="px-3 mb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
                  Admin Console
                </span>
              </div>
              <Link
                href="/dashboard/admin"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/admin"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>System Overview</span>
              </Link>
              <Link
                href="/dashboard/admin/users"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/admin/users"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Users className="h-4 w-4" />
                <span>Manage Users</span>
              </Link>
              <Link
                href="/dashboard/admin/trainers"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/admin/trainers"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <UserCheck className="h-4 w-4" />
                <span>Manage Trainers</span>
              </Link>
              <Link
                href="/dashboard/admin/exercises"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/admin/exercises"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Dumbbell className="h-4 w-4" />
                <span>Exercise Library</span>
              </Link>
              <Link
                href="/dashboard/admin/challenges"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/admin/challenges"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Trophy className="h-4 w-4" />
                <span>Challenges</span>
              </Link>
              <Link
                href="/dashboard/admin/reports"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/admin/reports"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Reports & Analytics</span>
              </Link>
              <Link
                href="/dashboard/admin/content-management"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === "/dashboard/admin/content-management"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <LayoutTemplate className="h-4 w-4" />
                <span>Content Management</span>
              </Link>
            </div>
          )}
        </nav>
      </div>

      {/* User / Footer */}
      <div className="border-t border-border/50 p-4">
        <div
          className="bg-background rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-muted border border-transparent hover:border-border transition-all group"
          onClick={handleLogout}
          role="button"
          aria-label="Log out"
        >
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold group-hover:bg-primary group-hover:text-primary-foreground transition-colors overflow-hidden">
            {user?.profilePicture ? (
              <Image
                src={user.profilePicture}
                alt="User"
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            ) : (
              user?.name?.charAt(0).toUpperCase() || "U"
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <h4 className="text-sm font-medium truncate text-foreground group-hover:text-primary transition-colors">
              {user?.name || "My Account"}
            </h4>
            <p className="text-xs text-muted-foreground truncate group-hover:text-foreground transition-colors">
              {user?.email || "Click to log out"}
            </p>
          </div>
          <LogOut className="h-4 w-4 text-muted-foreground group-hover:text-destructive transition-colors shrink-0" />
        </div>
      </div>
    </div>
  );
};

export default DashboardSidebar;
