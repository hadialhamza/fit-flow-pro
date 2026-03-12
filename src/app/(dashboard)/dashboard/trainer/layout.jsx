"use client";

import TrainerProtectedRoute from "@/components/modules/trainer/TrainerProtectedRoute";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Calendar } from "lucide-react";

export default function TrainerLayout({ children }) {
    const pathname = usePathname();

    const navItems = [
        {
            href: "/dashboard/trainer",
            label: "Overview",
            icon: <LayoutDashboard className="w-4 h-4" />,
            exact: true,
        },
        {
            href: "/dashboard/trainer/clients",
            label: "Clients",
            icon: <Users className="w-4 h-4" />,
        },
        {
            href: "/dashboard/trainer/schedule",
            label: "Schedule",
            icon: <Calendar className="w-4 h-4" />,
        },
    ];

    const isActive = (item) => {
        if (item.exact) {
            return pathname === item.href;
        }
        return pathname.startsWith(item.href);
    };

    return (
        <TrainerProtectedRoute>
            <div className="space-y-6">
                {/* Navigation Tabs */}
                <div className="flex items-center gap-2 bg-secondary/30 rounded-xl p-1 border-2 border-border">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all ${
                                isActive(item)
                                    ? "bg-primary text-primary-foreground shadow-md"
                                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                            }`}
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* Content */}
                {children}
            </div>
        </TrainerProtectedRoute>
    );
}
