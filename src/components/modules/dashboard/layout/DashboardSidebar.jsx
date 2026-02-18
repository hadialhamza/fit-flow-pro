"use client";

import React from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { usePathname } from "next/navigation";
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
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "Workouts", href: "/dashboard/workouts", icon: Dumbbell },
    { name: "Nutrition", href: "/dashboard/nutrition", icon: UtensilsCrossed },
    { name: "Goals", href: "/dashboard/goals", icon: Target },
    { name: "Community", href: "/dashboard/community", icon: Users },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

const DashboardSidebar = ({ className }) => {
    const pathname = usePathname();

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
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors relative group",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* User / Footer */}
            <div className="border-t p-4">
                <div className="bg-muted/50 rounded-xl p-3 flex items-center gap-3 cursor-pointer hover:bg-muted transition-colors">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                        S
                    </div>
                    <div className="flex-1 overflow-hidden hidden lg:block">
                        <h4 className="text-sm font-medium truncate">Saifur</h4>
                        <p className="text-xs text-muted-foreground truncate">
                            saifur@example.com
                        </p>
                    </div>
                    <LogOut className="h-4 w-4 text-muted-foreground hover:text-destructive transition-colors hidden lg:block" />
                </div>
            </div>
        </div>
    );
};

export default DashboardSidebar;
