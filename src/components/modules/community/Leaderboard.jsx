"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Medal, Star, Flame } from "lucide-react";
import { useGamification } from "@/hooks/useGamification";

const Leaderboard = () => {
    const { useLeaderboard } = useGamification();
    const { data: participants, isLoading } = useLeaderboard();

    if (isLoading) {
        return (
            <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-20 bg-zinc-100 dark:bg-zinc-800 rounded-2xl animate-pulse" />
                ))}
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-black text-zinc-900 dark:text-white flex items-center gap-3">
                        <Trophy className="w-8 h-8 text-yellow-500" />
                        Champions Wall
                    </h3>
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                        Top 10
                    </span>
                </div>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                    The most dedicated fitness warriors this month.
                </p>
            </div>

            <div className="p-4 space-y-2">
                <AnimatePresence>
                    {participants?.slice(0, 10).map((user, index) => (
                        <motion.div
                            key={user.userId}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${index === 0
                                    ? "bg-yellow-500/10 border border-yellow-500/20"
                                    : index === 1
                                        ? "bg-zinc-400/10 border border-zinc-400/20"
                                        : index === 2
                                            ? "bg-orange-600/10 border border-orange-600/20"
                                            : "hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                                }`}
                        >
                            {/* Rank */}
                            <div className="w-8 flex justify-center font-black text-lg text-zinc-400">
                                {index === 0 ? (
                                    <Medal className="w-6 h-6 text-yellow-500" />
                                ) : index === 1 ? (
                                    <Medal className="w-6 h-6 text-zinc-400" />
                                ) : index === 2 ? (
                                    <Medal className="w-6 h-6 text-orange-600" />
                                ) : (
                                    index + 1
                                )}
                            </div>

                            {/* Avatar */}
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-2 border-white dark:border-zinc-700 shadow-sm">
                                {user.photo ? (
                                    <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center font-bold text-zinc-400">
                                        {user.name.charAt(0)}
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1">
                                <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                                    {user.name}
                                </h4>
                                <div className="flex items-center gap-3 mt-0.5">
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary uppercase tracking-tight">
                                        Level {user.level}
                                    </span>
                                    {user.streak > 0 && (
                                        <div className="flex items-center gap-1 text-orange-500 font-bold text-[11px]">
                                            <Flame className="w-3 h-3 fill-current" />
                                            {user.streak} Days
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Points */}
                            <div className="text-right">
                                <div className="text-lg font-black text-zinc-900 dark:text-white leading-none">
                                    {user.points.toLocaleString()}
                                </div>
                                <div className="text-[10px] uppercase font-bold text-zinc-400 tracking-widest mt-1">
                                    Points
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Leaderboard;
