'use client'

import React from 'react'
import { Card } from '@/components/ui/Card'
import { Award, Trophy, Star, CheckCircle, Flame, Zap } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'

export default function Gamify() {
    return (
        <Container>
            <SectionTitle
                tag="Gamification"
                title="Stay Motivated with Gamification"
                subtitle="Earn rewards, build streaks, and level up as you progress."
                align="center"
            />

            {/* Cards Grid */}
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

                {/* Achievement Badges */}
                <Card className="bg-muted/50 backdrop-blur-xl border border-border p-8 shadow-xl flex flex-col items-center justify-center">
                    <Award className="w-10 h-10 mb-6 mx-auto text-primary" />
                    <h3 className="text-xl font-bold text-foreground mb-3 text-center">
                        Achievement Badges
                    </h3>
                    <p className="text-muted-foreground text-center mb-6">
                        Unlock special badges for milestones and consistent performance
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                        <div className="bg-muted/50 rounded-lg p-2 border border-yellow-500/30">
                            <Trophy className="w-6 h-6 text-yellow-400 mx-auto" />
                        </div>
                        <div className="bg-muted/50 rounded-lg p-2 border border-blue-500/30">
                            <Star className="w-6 h-6 text-blue-400 mx-auto" />
                        </div>
                        <div className="bg-muted/50 rounded-lg p-2 border border-emerald-500/30">
                            <CheckCircle className="w-6 h-6 text-emerald-400 mx-auto" />
                        </div>
                    </div>
                </Card>

                {/* Streak Counter */}
                <Card className="bg-muted/50 backdrop-blur-xl border border-border p-8 shadow-xl flex flex-col items-center justify-center">
                    <Flame className="w-10 h-10 mb-6 mx-auto text-accent" />
                    <h3 className="text-xl font-bold text-foreground mb-3 text-center">
                        Streak Counter
                    </h3>
                    <p className="text-muted-foreground text-center mb-6">
                        Build momentum with daily workout streaks
                    </p>
                    <div className="text-center">
                        <p className="text-6xl font-bold bg-linear-to-r from-orange-400 to-accent bg-clip-text text-transparent mb-2">
                            21
                        </p>
                        <p className="text-muted-foreground">consecutive days</p>
                    </div>
                </Card>

                {/* Level Progress */}
                <Card className="bg-muted/50 backdrop-blur-xl border border-border p-8 shadow-xl flex flex-col items-center justify-center">
                    <Zap className="w-10 h-10 mb-6 mx-auto text-purple-500" />
                    <h3 className="text-xl font-bold text-foreground mb-3 text-center">
                        Level Progress
                    </h3>
                    <p className="text-muted-foreground text-center mb-6">
                        Advance through levels as you complete workouts
                    </p>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Level 8</span>
                            <span className="text-purple-400">2,400 / 3,000 XP</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-3">
                            <div
                                className="bg-linear-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                                style={{ width: '80%' }}
                            ></div>
                        </div>
                    </div>
                </Card>
            </div>
        </Container>
    )
}