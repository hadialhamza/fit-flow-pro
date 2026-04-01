"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Users, UserCheck, Dumbbell, TrendingUp, Activity, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export const AdminStatsGrid = ({ stats, isLoading }) => {
    const items = [
        { 
            label: "Total Users", 
            value: stats?.totalUsers || 0, 
            icon: Users, 
            color: "text-blue-500", 
            bg: "bg-blue-500/10",
            trend: "+12.5%" 
        },
        { 
            label: "Active Trainers", 
            value: stats?.totalTrainers || 0, 
            icon: UserCheck, 
            color: "text-emerald-500", 
            bg: "bg-emerald-500/10",
            trend: "+2 new" 
        },
        { 
            label: "Total Workouts", 
            value: stats?.totalWorkouts || 0, 
            icon: Dumbbell, 
            color: "text-orange-500", 
            bg: "bg-orange-500/10",
            trend: "+450 this week" 
        },
        { 
            label: "System Health", 
            value: "99.9%", 
            icon: Activity, 
            color: "text-purple-500", 
            bg: "bg-purple-500/10",
            trend: "Stable" 
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, idx) => (
                <Card key={idx} className="border-border/50 bg-card/30 backdrop-blur-md overflow-hidden relative group hover:border-primary/40 transition-all duration-300 rounded-3xl">
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className={cn("p-3 rounded-2xl transition-transform group-hover:scale-110", item.bg, item.color)}>
                                <item.icon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-black uppercase px-2 py-1 bg-muted rounded-lg text-muted-foreground">{item.trend}</span>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{item.label}</p>
                            <h3 className={cn("text-2xl font-black", isLoading && "animate-pulse bg-muted rounded h-8 w-24")}>
                                {!isLoading && item.value}
                            </h3>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
