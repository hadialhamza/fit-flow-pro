'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import { Activity, BarChart3, Biohazard, Flame, Milestone } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    XAxis,
    ResponsiveContainer,
} from 'recharts';

const caloriesData = [
    { day: 'Sat', calories: 2600 },
    { day: 'Sun', calories: 2100 },
    { day: 'Mon', calories: 2100 },
    { day: 'Tue', calories: 2300 },
    { day: 'Wed', calories: 1900 },
    { day: 'Thu', calories: 2400 },
    { day: 'Fri', calories: 2200 },
];

const workoutData = [
    { day: 'Sat', workouts: 1 },
    { day: 'Sun', workouts: 1 },
    { day: 'Mon', workouts: 1 },
    { day: 'Tue', workouts: 0 },
    { day: 'Wed', workouts: 1 },
    { day: 'Thu', workouts: 1 },
    { day: 'Fri', workouts: 0 },
];

export default function Hero() {
    return (
        <Container>
            <section className="mx-auto px-6 pt-30 pb-14 bg-background text-foreground transition-colors duration-300">
                <div className="grid lg:grid-cols-2 gap-15 items-center">

                    {/* Left Content */}
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-8 space-y-3">
                            <div className="bg-linear-to-r from-primary to-muted-foreground bg-clip-text text-transparent">
                                Train Smarter.
                            </div>
                            <div className="text-muted-foreground">Track Better.</div>
                            <div className="text-accent/90">Transform Faster.</div>
                        </h1>

                        <p className="lg:text-lg text-muted-foreground mb-8 max-w-xl">
                            FitFlow Pro combines intelligent tracking, data-driven insights,
                            and personalized planning to help you achieve your fitness goals
                            with precision and consistency.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/register">
                                <Button
                                    size="md"
                                    className="bg-primary text-primary-foreground text-lg px-8 hover:opacity-90 transition"
                                >
                                    Start Your Journey
                                    <Milestone className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>

                            <Link href="features">
                                <Button
                                    size="md"
                                    variant="outline"
                                    className="border-border text-foreground text-lg px-8 hover:text-muted-foreground transition"
                                >
                                    Explore Features
                                    <Biohazard className="ml-2 w-5 h-5" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Dashboard Preview */}
                    <div className="relative">
                        <div className="absolute -inset-4 bg-linear-to-r from-primary/20 to-accent/20 blur-3xl rounded-3xl"></div>

                        <Card className="relative bg-secondary/40 backdrop-blur-xl border border-border p-6 rounded-2xl shadow-xl">

                            {/* Top Stats */}
                            <div className="grid grid-cols-2 gap-4 mb-6">

                                {/* Calories */}
                                <div className="bg-secondary/60 rounded-xl p-4 border border-border shadow-md">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Activity className="w-4 h-4 text-primary" />
                                        <span className="text-muted-foreground text-sm">
                                            Weekly Calories
                                        </span>
                                    </div>

                                    <ResponsiveContainer width="100%" height={60}>
                                        <AreaChart data={caloriesData}>
                                            <defs>
                                                <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <Area
                                                type="monotone"
                                                dataKey="calories"
                                                stroke="var(--primary)"
                                                fillOpacity={1}
                                                fill="url(#colorCalories)"
                                                strokeWidth={2}
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>

                                    <p className="text-2xl font-bold text-foreground mt-2">
                                        15,600
                                    </p>
                                </div>

                                {/* Streak */}
                                <div className="bg-secondary/60 rounded-xl p-4 border border-border shadow-md">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Flame className="w-4 h-4 text-accent" />
                                        <span className="text-muted-foreground text-sm">
                                            Streak
                                        </span>
                                    </div>

                                    <div className="flex flex-col items-center justify-center pt-4">
                                        <p className="text-4xl font-bold text-accent">21</p>
                                        <p className="text-xs text-muted-foreground">Days</p>
                                    </div>
                                </div>
                            </div>

                            {/* Goal Progress */}
                            <div className="bg-secondary/60 rounded-xl p-4 border border-border mb-4 shadow-md">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-muted-foreground text-sm">
                                        Goal Progress
                                    </span>
                                    <span className="text-primary font-semibold">78%</span>
                                </div>

                                <div className="w-full bg-muted rounded-full h-3">
                                    <div
                                        className="bg-linear-to-r from-primary to-accent h-3 rounded-full"
                                        style={{ width: '78%' }}
                                    ></div>
                                </div>
                            </div>

                            {/* Workout Frequency */}
                            <div className="bg-secondary/60 rounded-xl p-4 border border-border shadow-md">
                                <div className="flex items-center gap-2 mb-3">
                                    <BarChart3 className="w-4 h-4 text-primary" />
                                    <span className="text-muted-foreground text-sm">
                                        Workout Frequency
                                    </span>
                                </div>

                                <ResponsiveContainer width="100%" height={80}>
                                    <LineChart data={workoutData}>
                                        <Line
                                            type="monotone"
                                            dataKey="workouts"
                                            stroke="var(--primary)"
                                            strokeWidth={3}
                                            dot={{ fill: 'var(--primary)', r: 4 }}
                                        />
                                        <XAxis
                                            dataKey="day"
                                            tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>
        </Container>
    );
}