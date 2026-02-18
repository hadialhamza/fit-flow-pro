"use client";

import React from "react";
import StatsCard from "@/components/modules/dashboard/StatsCard";
import RecentActivity from "@/components/modules/dashboard/RecentActivity";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Activity, Flame, Timer, TrendingUp, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

const DashboardPage = () => {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Hello, Saifur! 👋</h2>
                    <p className="text-muted-foreground">Here's your daily activity summary.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium">
                        📅 Today, {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <StatsCard title="Total Workouts" value="12" change="+2.5%" icon={Activity} />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <StatsCard title="Calories Burned" value="2,340" change="+12%" icon={Flame} trend="up" />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <StatsCard title="Active Minutes" value="340" change="-5.4%" icon={Timer} trend="down" />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <StatsCard title="Progress" value="85%" change="+4%" icon={TrendingUp} />
                </motion.div>
            </div>

            {/* Main Content Grid: Chart + Recent Activity */}
            <div className="grid gap-6 lg:grid-cols-7">

                {/* Chart Section (Placeholder for now) */}
                <motion.div
                    className="lg:col-span-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card className="h-full min-h-[400px]">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart3 className="h-5 w-5 text-primary" />
                                Weekly Activity
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="h-[350px] flex items-center justify-center bg-secondary/20 rounded-xl border border-dashed border-border m-4">
                            <div className="text-center space-y-2">
                                <BarChart3 className="h-10 w-10 text-muted-foreground mx-auto opacity-50" />
                                <p className="text-muted-foreground">Activity Chart Visualization</p>
                                <p className="text-xs text-muted-foreground">(Requires Chart.js or Recharts)</p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Recent Activity List */}
                <motion.div
                    className="lg:col-span-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <RecentActivity />
                </motion.div>
            </div>
        </div>
    );
};

export default DashboardPage;
