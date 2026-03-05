"use client";

import React from "react";
import { useUser } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import {
    Users,
    Calendar,
    Award,
    Clock,
    TrendingUp,
    MessageSquare,
    ClipboardList,
    Activity
} from "lucide-react";
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from "recharts";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const trainerStats = [
    {
        title: "Active Clients",
        value: "24",
        description: "Clients currently in training",
        icon: Users,
        trend: "+3 this week",
        color: "blue"
    },
    {
        title: "Today's Sessions",
        value: "8",
        description: "Scheduled workout sessions",
        icon: Calendar,
        trend: "5 completed",
        color: "green"
    },
    {
        title: "Client Retention",
        value: "92%",
        description: "Monthly average",
        icon: Award,
        trend: "+2% vs last month",
        color: "purple"
    },
    {
        title: "Avg. Duration",
        value: "54m",
        description: "Per session duration",
        icon: Clock,
        trend: "Stable",
        color: "orange"
    }
];

const clientActivityData = [
    { name: "Mon", sessions: 12 },
    { name: "Tue", sessions: 15 },
    { name: "Wed", sessions: 18 },
    { name: "Thu", sessions: 14 },
    { name: "Fri", sessions: 22 },
    { name: "Sat", sessions: 10 },
    { name: "Sun", sessions: 5 },
];

export default function TrainerDashboardPage() {
    const { data: user } = useUser();

    return (
        <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
            {/* Header Section */}
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-blue-500/10 via-background to-purple-500/10 border border-blue-500/20 shadow-xl p-8">
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-blue-500/20 text-blue-500">
                                <Activity className="w-5 h-5 animate-pulse" />
                            </span>
                            <span className="text-sm font-bold tracking-widest text-blue-500 uppercase">
                                Trainer Command Center
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">
                            Welcome back, Coach <span className="text-blue-500">{user?.name?.split(" ")[0]}</span>
                        </h1>
                        <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl">
                            You have 8 sessions scheduled for today. Your clients are making great progress!
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <div className="px-6 py-4 bg-background/50 backdrop-blur-md rounded-2xl border border-border/50 text-center shadow-lg">
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Total Impact</p>
                            <p className="text-2xl font-black text-foreground">1.2k <span className="text-xs text-blue-500">Hours</span></p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {trainerStats.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:border-blue-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/5 group border-border/50 bg-card/60 backdrop-blur-xl group overflow-hidden rounded-2xl">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-blue-500 transition-colors">
                                    {stat.title}
                                </CardTitle>
                                <div className={cn(
                                    "p-2.5 rounded-xl transition-all duration-500",
                                    stat.color === 'blue' ? "bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white" :
                                        stat.color === 'green' ? "bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white" :
                                            stat.color === 'purple' ? "bg-purple-500/10 text-purple-500 group-hover:bg-purple-500 group-hover:text-white" :
                                                "bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white"
                                )}>
                                    <stat.icon className="h-5 w-5" />
                                </div>
                            </CardHeader>
                            <CardContent className="pt-2">
                                <div className="text-3xl font-black mb-1 tracking-tighter">{stat.value}</div>
                                <div className="flex items-center justify-between mt-4">
                                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{stat.description}</p>
                                    <div className="flex items-center gap-1 text-[10px] font-bold text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
                                        {stat.trend}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Session Load Chart */}
                <Card className="lg:col-span-2 p-8 border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-500/5">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h3 className="text-2xl font-black flex items-center gap-3 tracking-tight">
                                Weekly Session Load
                                <TrendingUp className="w-5 h-5 text-blue-500" />
                            </h3>
                            <p className="text-xs text-muted-foreground font-bold mt-1 uppercase tracking-widest">Total sessions per day</p>
                        </div>
                    </div>

                    <div className="h-[300px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={clientActivityData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))', fontWeight: 700 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))', fontWeight: 700 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                                    contentStyle={{
                                        backgroundColor: 'hsl(var(--card))',
                                        borderRadius: '16px',
                                        border: '1px solid hsl(var(--border))',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                                    }}
                                />
                                <Bar dataKey="sessions" radius={[6, 6, 0, 0]}>
                                    {clientActivityData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={index === 4 ? "hsl(var(--primary))" : "hsl(var(--primary) / 0.3)"}
                                            className="transition-all duration-300 hover:fill-primary"
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Quick Actions / Recent Activity */}
                <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col">
                    <h3 className="text-xl font-black mb-6 tracking-tight flex items-center gap-2">
                        <ClipboardList className="w-5 h-5 text-blue-500" />
                        Quick Actions
                    </h3>

                    <div className="space-y-4 flex-1">
                        <Link href="/dashboard/clients" className="block p-4 rounded-2xl bg-secondary/50 border border-border/50 hover:border-blue-500/50 hover:bg-secondary transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    <Users className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">Manage Clients</p>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Review profiles & progress</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/dashboard/workouts/create" className="block p-4 rounded-2xl bg-secondary/50 border border-border/50 hover:border-green-500/50 hover:bg-secondary transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 rounded-xl bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white transition-colors">
                                    <ClipboardList className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">New Routine</p>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Create custom workout plans</p>
                                </div>
                            </div>
                        </Link>

                        <Link href="/dashboard/chat" className="block p-4 rounded-2xl bg-secondary/50 border border-border/50 hover:border-purple-500/50 hover:bg-secondary transition-all group">
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                    <MessageSquare className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold">Client Messages</p>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">4 unread notifications</p>
                                </div>
                            </div>
                        </Link>
                    </div>

                    <div className="mt-8 pt-6 border-t border-border/50">
                        <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">
                            <span>Status</span>
                            <span className="text-green-500 flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                On Duty
                            </span>
                        </div>
                        <button className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                            Go Offline
                        </button>
                    </div>
                </Card>
            </div>
        </div>
    );
}

// Minimal Link stub for compilation if next/link is not imported
import Link from "next/link";
