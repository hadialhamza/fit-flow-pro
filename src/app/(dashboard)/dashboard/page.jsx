import { DashboardStatsGrid, DashboardMainGrid } from "@/components/modules/dashboard/DashboardAnimatedSections";

// Server Component — no 'use client' needed (Leaf Pattern)
export const metadata = {
    title: "Dashboard — FitFlow Pro",
    description: "Your personal fitness dashboard",
};

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Hello, there! 👋</h2>
                    <p className="text-muted-foreground">{"Here's your daily activity summary."}</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                        📅 Today, {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    </div>
                </div>
            </div>

            {/* Stats Grid — Client Component (animations) */}
            <DashboardStatsGrid />

            {/* Chart + Recent Activity — Client Component (animations) */}
            <DashboardMainGrid />
        </div>
    );
}
