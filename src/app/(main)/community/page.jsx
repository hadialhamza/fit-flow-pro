"use client";

import React from "react";
import TransformationFeed from "@/components/modules/community/TransformationFeed";
import Leaderboard from "@/components/modules/community/Leaderboard";
import PublicStreaks from "@/components/modules/community/PublicStreaks";
import { Users, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";
import ProtectedRoute from "@/components/modules/auth/ProtectedRoute";

export default function CommunityPage() {
    return (
        <ProtectedRoute>
            <div className="bg-zinc-50 dark:bg-black min-h-screen pb-20">
                {/* Hero section with increased top padding */}
                <div className="relative overflow-hidden pt-24 pb-24 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-center"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
                                <Users className="w-5 h-5 text-primary" />
                                <span className="text-primary text-xs font-black uppercase tracking-widest">FitFlow Community</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter mb-6 leading-none">
                                PUSH YOUR LIMITS <br />
                                <span className="text-primary">TOGETHER.</span>
                            </h1>

                            <p className="max-w-2xl mx-auto text-zinc-500 dark:text-zinc-400 text-lg md:text-xl font-medium mb-10 leading-relaxed">
                                Connect with fellow fitness enthusiasts, share your transformation journey,
                                and climb the leaderboard to become a legend.
                            </p>

                            <div className="flex flex-wrap items-center justify-center gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                                        <Zap className="w-5 h-5 text-yellow-500" />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm font-black dark:text-white uppercase leading-tight">Live Stats</div>
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Real-time update</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                                        <Shield className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className="text-left">
                                        <div className="text-sm font-black dark:text-white uppercase leading-tight">Verified Stories</div>
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Community Approved</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Decorative background elements */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-0">
                        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute -bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-700" />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <PublicStreaks />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Main Feed */}
                        <div className="lg:col-span-8 order-2 lg:order-1">
                            <div className="flex items-center gap-3 mb-8 px-2">
                                <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">Transformation Wall</h2>
                                <div className="h-[2px] flex-1 bg-gradient-to-r from-zinc-200 dark:from-zinc-800 to-transparent" />
                            </div>
                            <TransformationFeed />
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24">
                            <div className="flex items-center gap-3 mb-8 px-2">
                                <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">Leaderboard</h2>
                                <div className="h-[2px] flex-1 bg-gradient-to-r from-zinc-200 dark:from-zinc-800 to-transparent" />
                            </div>
                            <Leaderboard />

                            {/* Extra sidebar cards could go here */}
                            <div className="mt-8 bg-black dark:bg-white rounded-[2rem] p-8 text-white dark:text-black shadow-xl">
                                <h4 className="text-xl font-black mb-3 leading-tight uppercase">Ready to join the elite?</h4>
                                <p className="text-sm text-zinc-400 dark:text-zinc-500 font-medium mb-6">
                                    Consistency is the key to unlocking your true potential. Log your workouts and meals daily!
                                </p>
                                <button className="w-full bg-primary hover:bg-primary/90 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-primary/30">
                                    VIEW PLANS
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
