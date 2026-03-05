"use client";

import React from "react";
import { useAdminStats } from "@/hooks/useAdmin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import {
    Users,
    Dumbbell,
    TrendingUp,
    UserPlus,
    Activity,
    ArrowUpRight,
    ShieldCheck,
    Zap
} from "lucide-react";
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import Loader from "@/components/ui/Loader";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
    const { data: statsData, isLoading, error } = useAdminStats();

    if (isLoading) return <Loader fullScreen={false} />;
    if (error) return <div className="p-8 text-destructive text-center font-bold">Error loading administrative engine: {error.message}</div>;

    const stats = statsData.data;

    const cards = [
        {
            title: "Total Users",
            value: stats.totalUsers,
            description: "Total registered accounts",
            icon: Users,
            trend: "+12.5%",
            color: "blue"
        },
        {
            title: "New Users",
            value: stats.newUsers,
            description: "Last 30 days registration",
            icon: UserPlus,
            trend: "+18.2%",
            color: "green"
        },
        {
            title: "Total Workouts",
            value: stats.totalWorkouts,
            description: "Sessions logged by users",
            icon: Dumbbell,
            trend: "+5.4%",
            color: "purple"
        },
        {
            title: "System Uptime",
            value: "99.99%",
            description: "Server availability",
            icon: Activity,
            trend: "Steady",
            color: "orange"
        }
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
            {/* Minimal Welcome Section for Dashboard Embedding */}
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                    <ShieldCheck className="h-4 w-4" /> Administrative Overview
                </div>
                <h1 className="text-3xl font-black tracking-tight">System Control Center</h1>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => (
                    <motion.div
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 group border-border/50 bg-card/60 backdrop-blur-xl group overflow-hidden">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors">
                                    {card.title}
                                </CardTitle>
                                <div className={cn(
                                    "p-2.5 rounded-xl transition-all duration-500",
                                    card.color === 'blue' ? "bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white" :
                                        card.color === 'green' ? "bg-green-500/10 text-green-500 group-hover:bg-green-500 group-hover:text-white" :
                                            card.color === 'purple' ? "bg-purple-500/10 text-purple-500 group-hover:bg-purple-500 group-hover:text-white" :
                                                "bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white"
                                )}>
                                    <card.icon className="h-5 w-5" />
                                </div>
                            </CardHeader>
                            <CardContent className="pt-2">
                                <div className="text-3xl font-black mb-1 tracking-tighter">{card.value}</div>
                                <div className="flex items-center justify-between mt-4">
                                    <p className="text-[10px] text-muted-foreground font-medium uppercase">{card.description}</p>
                                    <div className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                                        <TrendingUp className="h-3 w-3" />
                                        {card.trend}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Analytics & System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Chart */}
                <Card className="lg:col-span-2 p-8 border-border/50 bg-card/50 backdrop-blur-xl rounded-2xl shadow-2xl shadow-primary/5">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h3 className="text-xl font-black flex items-center gap-3 tracking-tight">
                                Activity Pulse
                                <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                            </h3>
                            <p className="text-xs text-muted-foreground font-medium mt-1 uppercase tracking-widest">Workout logs activity (7D)</p>
                        </div>
                    </div>

                    <div className="h-[300px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.dailyWorkoutActivity}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="_id"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fill: '#666', fontWeight: 600 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 10, fill: '#666', fontWeight: 600 }}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '16px', border: '1px solid hsl(var(--border))', fontSize: '12px', fontWeight: 'bold' }}
                                    cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '4 4' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="count"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorCount)"
                                    animationDuration={2500}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* System Health */}
                <Card className="p-8 border-border/50 bg-[#0c0c0d] text-green-500 font-mono text-[10px] overflow-hidden relative rounded-2xl flex flex-col shadow-2xl">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-green-500 to-primary/20" />
                    <div className="flex items-center gap-2 mb-6 border-b border-green-500/20 pb-4">
                        <div className="w-2 h-2 rounded-full bg-red-500/50" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                        <div className="w-2 h-2 rounded-full bg-green-500/50" />
                        <div className="ml-auto text-[8px] uppercase font-bold text-green-500/50">Admin/Term/1.0.4</div>
                    </div>

                    <div className="flex-1 space-y-2 overflow-y-auto scrollbar-hide">
                        <div>{"# system.init();"}</div>
                        <div className="text-green-500/80">{" >> "} Initializing env... OK</div>
                        <div className="text-green-500/80">{" >> "} Database... CONNECTED</div>
                        <div className="text-green-500/80">{" >> "} Auth Service... OK</div>
                        <div className="text-green-500/80">{" >> "} Port 5000... LISTENING</div>
                        <div className="flex gap-2 pt-2">
                            <span className="animate-pulse">_</span>
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-green-500/10 flex flex-col gap-3">
                        <div className="flex justify-between items-center font-bold">
                            <span>CPU LOAD</span>
                            <span>12%</span>
                        </div>
                        <div className="w-full h-1 bg-green-500/10 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[12%] animate-pulse" />
                        </div>

                        <div className="flex justify-between items-center font-bold">
                            <span>MEMORY</span>
                            <span>42%</span>
                        </div>
                        <div className="w-full h-1 bg-green-500/10 rounded-full overflow-hidden">
                            <div className="h-full bg-green-500 w-[42%]" />
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
