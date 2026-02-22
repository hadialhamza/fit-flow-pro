"use client";

import React from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Dumbbell,
    UtensilsCrossed,
    Users,
    Settings,
    LogOut,
    Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

const navigation = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard, active: true },
    { name: "Workouts", href: "/dashboard/workouts", icon: Dumbbell, active: false },
    { name: "Nutrition", href: "/dashboard/nutrition", icon: UtensilsCrossed, active: false },
    { name: "Goals", href: "/dashboard/goals", icon: Target, active: false },
    { name: "Community", href: "/dashboard/community", icon: Users, active: false },
    { name: "Settings", href: "/dashboard/settings", icon: Settings, active: false },
];

const DashboardSidebar = ({ className }) => {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        // Redirect to login on logout
        router.push("/login");
    };

    return (
        <div className={cn("flex flex-col h-full border-r bg-card", className)}>
            {/* Header */}
            <div className="flex h-16 items-center border-b px-6">
                <Logo variant="standard" />
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-6 px-4">
                <nav className="flex flex-col gap-1">
                    {navigation.map((item) => {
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
                                            : "text-muted-foreground/50 cursor-not-allowed"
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
                                <span className="hidden lg:block">{item.name}</span>
                                {!item.active && (
                                    <span className="hidden lg:block ml-auto text-[10px] bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full">
                                        Soon
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* User / Footer */}
            <div className="border-t p-4">
                <div
                    className="bg-muted/50 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-muted transition-colors"
                    onClick={handleLogout}
                    role="button"
                    aria-label="Log out"
                >
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        U
                    </div>
                    <div className="flex-1 overflow-hidden hidden lg:block">
                        <h4 className="text-sm font-medium truncate">My Account</h4>
                        <p className="text-xs text-muted-foreground truncate">
                            Click to log out
                        </p>
                    </div>
                    <LogOut className="h-4 w-4 text-muted-foreground hover:text-destructive transition-colors hidden lg:block" />
                </div>
            </div>
        </div>
    );
};

export default DashboardSidebar;
