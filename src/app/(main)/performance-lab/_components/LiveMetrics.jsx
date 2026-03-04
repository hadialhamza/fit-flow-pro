'use client'

import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import {
    Activity,
    Calendar,
    Target,
    TrendingDown,
    TrendingUp,
} from 'lucide-react'
import React from 'react'
import {
    Bar,
    BarChart,
    Line,
    LineChart,
    ResponsiveContainer,
} from 'recharts'

const calorieData = [
    { day: 'M', value: 420 },
    { day: 'T', value: 380 },
    { day: 'W', value: 520 },
    { day: 'T', value: 450 },
    { day: 'F', value: 490 },
    { day: 'S', value: 610 },
    { day: 'S', value: 580 },
]

const frequencyData = [
    { day: 'M', workouts: 1 },
    { day: 'T', workouts: 2 },
    { day: 'W', workouts: 1 },
    { day: 'T', workouts: 0 },
    { day: 'F', workouts: 2 },
    { day: 'S', workouts: 1 },
    { day: 'S', workouts: 1 },
]

export default function LiveMetrics() {
    return (
        <section className="py-16 px-8 bg-background text-foreground">
            <SectionTitle
                tag="Live Performance Metrics"
                tagIcon={
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                }
                title="Real-Time Intelligence Overview"
                subtitle="Track every metric that matters. Your complete performance snapshot, updated in real-time."
                align="center"
                className="mb-8"
            />

            {/* Metrics Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Card 1 */}
                <div className="bg-secondary/80 backdrop-blur-xl border border-border rounded-2xl shadow-lg p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-linear-to-br from-cyan-500/10 to-cyan-600/30 flex items-center justify-center">
                            <Activity className="w-6 h-6 text-primary" />
                        </div>

                        <div className="flex items-center gap-1 px-2 py-1 bg-primary/20 border border-primary/30 rounded-lg">
                            <TrendingUp className="w-3 h-3 text-primary" />
                            <span className="text-xs text-primary font-semibold">
                                +12%
                            </span>
                        </div>
                    </div>

                    <div className="mb-2">
                        <div className="text-sm text-muted-foreground mb-2">
                            Calories Burned
                        </div>
                        <div className="text-3xl font-bold">3,450</div>
                    </div>

                    <div className="h-16 my-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={calorieData}>
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="var(--primary)"
                                    strokeWidth={3}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="text-xs text-muted-foreground">
                        +412 cal from last week
                    </div>
                </div>

                {/* Card 2 */}
                <div className="bg-secondary/80 backdrop-blur-xl border border-border rounded-2xl shadow-lg p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500/10 to-emerald-600/30 flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-primary" />
                        </div>

                        <div className="flex items-center gap-1 px-2 py-1 bg-primary/20 border border-primary/30 rounded-lg">
                            <TrendingUp className="w-3 h-3 text-primary" />
                            <span className="text-xs text-primary font-semibold">+2</span>
                        </div>
                    </div>

                    <div className="mb-2">
                        <div className="text-sm text-muted-foreground mb-2">
                            Workout Frequency
                        </div>
                        <div className="text-3xl font-bold">8 Sessions</div>
                    </div>

                    <div className="h-16 my-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={frequencyData}>
                                <Bar
                                    dataKey="workouts"
                                    fill="var(--primary)"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="text-xs text-muted-foreground">
                        2 more sessions than last week
                    </div>
                </div>

                {/* Card 3 */}
                <div className="bg-secondary/80 backdrop-blur-xl border border-border rounded-2xl shadow-lg p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-linear-to-br from-purple-500/10 to-purple-600/30 flex items-center justify-center">
                            <Target className="w-6 h-6 text-purple-400" />
                        </div>

                        <div className="flex items-center gap-1 px-2 py-1 bg-red-500/20 border border-red-500/30 rounded-lg">
                            <TrendingDown className="w-3 h-3 text-red-400" />
                            <span className="text-xs text-red-400 font-semibold">
                                -5%
                            </span>
                        </div>
                    </div>

                    <div className="mb-2">
                        <div className="text-sm text-muted-foreground mb-2">
                            Goal Completion
                        </div>
                        <div className="text-3xl font-bold">84%</div>
                    </div>

                    <div className="flex items-center justify-center h-16 my-4">
                        <div className="relative w-20 h-20">
                            <svg className="w-20 h-20 transform -rotate-90">
                                {/* Background Track */}
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="34"
                                    stroke="var(--border)"
                                    strokeWidth="6"
                                    fill="none"
                                />

                                {/* Progress Circle with Gradient */}
                                <circle
                                    cx="40"
                                    cy="40"
                                    r="34"
                                    stroke="url(#goalGradient)"
                                    strokeWidth="6"
                                    fill="none"
                                    strokeDasharray={`${2 * Math.PI * 34 * 0.84} ${2 * Math.PI * 34}`}
                                    strokeLinecap="round"
                                />

                                {/* Gradient Definition */}
                                <defs>
                                    <linearGradient
                                        id="goalGradient"
                                        x1="0%"
                                        y1="0%"
                                        x2="100%"
                                        y2="100%"
                                    >
                                        <stop offset="0%" stopColor="#8b5cf6" />
                                        <stop offset="100%" stopColor="#ec4899" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-sm font-bold">84%</span>
                            </div>
                        </div>
                    </div>

                    <div className="text-xs text-muted-foreground">
                        Down from 89% last month
                    </div>
                </div>

                {/* Card 4 */}
                <div className="bg-secondary/80 backdrop-blur-xl border border-border rounded-2xl shadow-lg p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-linear-to-br from-orange-500/10 to-orange-600/30 flex items-center justify-center">
                            <span className="text-2xl">🔥</span>
                        </div>

                        <div className="flex items-center gap-1 px-2 py-1 bg-primary/20 border border-primary/30 rounded-lg">
                            <TrendingUp className="w-3 h-3 text-primary" />
                            <span className="text-xs text-primary font-semibold">
                                +1.2
                            </span>
                        </div>
                    </div>

                    <div className="mb-2">
                        <div className="text-sm text-muted-foreground mb-2">
                            Consistency Score
                        </div>
                        <div className="text-3xl font-bold">9.2/10</div>
                    </div>

                    <div className="h-8 bg-muted rounded-full overflow-hidden relative my-8">
                        <div className="h-full w-[92%] bg-linear-to-r from-primary to-accent rounded-full"></div>
                    </div>

                    <div className="text-xs text-muted-foreground">
                        Improved by 13% over 30 days
                    </div>
                </div>
            </div>
        </section>
    )
}