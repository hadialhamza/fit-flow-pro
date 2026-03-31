"use client";

import React from "react";
import { useUser, useTrainers } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useTrainerOverview } from "@/hooks/useTrainer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import {
    Users,
    Calendar,
    Award,
    Clock,
    TrendingUp,
    MessageSquare,
    ClipboardList,
    Activity,
    Loader2,
    UserPlus,
    ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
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
import Link from "next/link";
import Image from "next/image";

export default function TrainerDashboardPage() {
    const router = useRouter();
    const { data: user } = useUser();
    const { data: overviewData, isLoading: isTrainerLoading } = useTrainerOverview();
    const { data: trainers, isLoading: isTrainersLoading } = useTrainers();

    // If Trainer: Show Trainer Dashboard (Command Center)
    if (user?.role === "trainer") {
        if (isTrainerLoading) {
            return (
                <div className="h-[60vh] flex items-center justify-center">
                    <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
                </div>
            );
        }

        const overview = overviewData || {};
        const stats = overview.stats || {};
        const upcomingSessions = overview.upcomingSessions || [];
        const recentActivities = overview.recentActivities || [];

        const trainerStats = [
            {
                title: "Active Clients",
                value: stats.totalClients || 0,
                description: "Clients currently in training",
                icon: Users,
                trend: "Updated",
                color: "blue"
            },
            {
                title: "Upcoming Sessions",
                value: stats.upcomingSessions || 0,
                description: "Next 7 days",
                icon: Calendar,
                trend: "Real-time",
                color: "green"
            },
            {
                title: "Total Sessions",
                value: stats.totalSessions || 0,
                description: "This month",
                icon: Award,
                trend: "Growth",
                color: "purple"
            },
            {
                title: "Recent Workouts",
                value: recentActivities.length || 0,
                description: "By your clients",
                icon: Activity,
                trend: "Live",
                color: "orange"
            }
        ];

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
                                You have {stats.upcomingSessions || 0} sessions scheduled. Your clients are making great progress!
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <Link href="/dashboard/trainer/chat" className="px-6 py-3 rounded-xl bg-blue-600 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:scale-105 transition-transform flex items-center gap-2">
                                <MessageSquare className="w-4 h-4" /> Client Chat
                            </Link>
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
                    {/* Upcoming Sessions */}
                    <Card className="lg:col-span-2 p-8 border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl shadow-2xl shadow-blue-500/5">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-black flex items-center gap-3 tracking-tight">
                                    Upcoming Sessions
                                    <Calendar className="w-5 h-5 text-blue-500" />
                                </h3>
                                <p className="text-xs text-muted-foreground font-bold mt-1 uppercase tracking-widest">Next 7 days scheduled</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {upcomingSessions.length > 0 ? (
                                upcomingSessions.map((session) => (
                                    <div key={session._id} className="flex items-center justify-between p-4 rounded-2xl bg-secondary/30 border border-border/50">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex flex-col items-center justify-center text-blue-500">
                                                <span className="text-[10px] font-black uppercase">{new Date(session.sessionDate).toLocaleString('default', { month: 'short' })}</span>
                                                <span className="text-lg font-black leading-none">{new Date(session.sessionDate).getDate()}</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">{session.type}</p>
                                                <p className="text-xs text-muted-foreground">{new Date(session.sessionDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {session.duration}m</p>
                                            </div>
                                        </div>
                                        <div className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-widest">
                                            {session.status}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12 text-muted-foreground">
                                    <p className="text-sm font-medium">No sessions scheduled for this week.</p>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Recent Client Activities */}
                    <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col">
                        <h3 className="text-xl font-black mb-6 tracking-tight flex items-center gap-2">
                            <Activity className="w-5 h-5 text-blue-500" />
                            Client Activity
                        </h3>

                        <div className="space-y-4 flex-1">
                            {recentActivities.length > 0 ? (
                                recentActivities.map((activity) => (
                                    <div key={activity._id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 shrink-0">
                                            <Activity className="w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold truncate">{activity.clientName}</p>
                                            <p className="text-[10px] text-muted-foreground truncate uppercase font-bold tracking-wider">{activity.exerciseName}</p>
                                        </div>
                                        <div className="ml-auto text-right">
                                            <p className="text-xs font-black text-blue-500">{activity.calories} cal</p>
                                            <p className="text-[9px] text-muted-foreground font-bold">{activity.duration}m</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    <p className="text-xs font-medium">No recent workouts logged by clients.</p>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 pt-6 border-t border-border/50">
                            <Link href="/dashboard/trainer/clients" className="w-full inline-flex items-center justify-center py-3 rounded-xl bg-primary text-primary-foreground font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                                View All Clients
                            </Link>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    // --- USER VIEW ---
    if (isTrainersLoading) {
        return (
            <div className="h-[60vh] flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
        );
    }

    const myTrainer = Array.isArray(trainers) ? trainers.find(t => t._id === user?.trainerId) : null;

    return (
        <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
            {myTrainer ? (
                <>
                    {/* User's Trainer Profile Card */}
                    <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-xl rounded-4xl shadow-2xl">
                        <div className="relative h-64 md:h-80 overflow-hidden">
                            <Image 
                                src={myTrainer.profilePicture || "https://images.unsplash.com/photo-1544005313-94ddf0286df2"} 
                                alt={myTrainer.name}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
                            <div className="absolute bottom-8 left-8 right-8">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                                    <div className="space-y-2">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-widest backdrop-blur-md">
                                            Your Personal Coach
                                        </div>
                                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground">{myTrainer.name}</h1>
                                        <p className="text-primary font-bold flex items-center gap-2">
                                            <Award className="w-5 h-5" />
                                            {myTrainer.specialization}
                                        </p>
                                    </div>
                                    <div className="flex gap-4">
                                        <Link href="/dashboard/trainer/chat" className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center gap-2">
                                            <MessageSquare className="w-4 h-4" /> Message
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <CardContent className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="md:col-span-2 space-y-6">
                                <h3 className="text-2xl font-black tracking-tight">About Coach</h3>
                                <p className="text-muted-foreground leading-relaxed font-medium">
                                    {myTrainer.bio}
                                </p>
                            </div>
                            <div className="space-y-6">
                                <h3 className="text-2xl font-black tracking-tight">Stats</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-3xl bg-secondary/30 border border-border/50 text-center">
                                        <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Rating</p>
                                        <p className="text-xl font-black text-foreground">{myTrainer.rating || "4.8"}</p>
                                    </div>
                                    <div className="p-4 rounded-3xl bg-secondary/30 border border-border/50 text-center">
                                        <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Impact</p>
                                        <p className="text-xl font-black text-foreground">{myTrainer.clientsCount || "10"}+</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Upcoming Sessions Box */}
                    <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-xl rounded-4xl shadow-xl">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                                <Calendar className="w-6 h-6 text-primary" />
                                My Training Schedule
                            </h3>
                            <Button variant="ghost" className="text-primary font-bold text-xs uppercase tracking-widest gap-2">
                                View Full Calendar <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                        <div className="flex items-center justify-center py-12 text-muted-foreground bg-secondary/20 rounded-3xl border-2 border-dashed border-border/50">
                            <p className="font-medium">No sessions scheduled for this week. Contact coach to book!</p>
                        </div>
                    </Card>
                </>
            ) : (
                <div className="h-[70vh] flex flex-col items-center justify-center text-center px-4">
                    <div className="w-24 h-24 rounded-4xl bg-primary/10 flex items-center justify-center mb-8 border-2 border-primary/20 rotate-3">
                        <Users className="w-12 h-12 text-primary" />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">No Coach Assigned</h2>
                    <p className="text-muted-foreground text-lg font-medium max-w-lg mb-10 leading-relaxed">
                        Accelerate your results with elite coaching. Browse our world-class trainers and find the perfect match for your goals.
                    </p>
                    <Link href="/dashboard/trainer/find" className="group px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-primary/30 hover:scale-[1.03] transition-all flex items-center gap-4">
                        Discover Trainers <UserPlus className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            )}
        </div>
    );
}
