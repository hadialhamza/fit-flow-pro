"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, TrendingUp } from "lucide-react";
import { useGamification } from "@/hooks/useGamification";

const PublicStreaks = () => {
    const { useLeaderboard } = useGamification();
    const { data: participants } = useLeaderboard();

    // Filter users with at least 1 day streak
    const streakUsers = participants?.filter(u => u.streak > 0).sort((a, b) => b.streak - a.streak);

    if (!streakUsers || streakUsers.length === 0) return null;

    return (
        <div className="mb-12">
            <div className="flex items-center gap-3 mb-6 px-4">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                    <Flame className="w-6 h-6 text-orange-500 fill-current" />
                </div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">
                    Current Hot Streaks
                </h3>
                <span className="ml-auto flex items-center gap-1 text-[10px] font-black text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-full uppercase tracking-widest">
                    <TrendingUp className="w-3 h-3" />
                    Keep it going
                </span>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 px-4 no-scrollbar">
                {streakUsers.map((user, index) => (
                    <motion.div
                        key={user.userId}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex-shrink-0 flex flex-col items-center gap-2 group cursor-pointer"
                    >
                        <div className="relative">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-500 p-0.5 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-full h-full rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                    {user.photo ? (
                                        <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-lg font-bold text-zinc-400">
                                            {user.name.charAt(0)}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="absolute -bottom-1 -right-1 bg-white dark:bg-zinc-900 border border-orange-500 rounded-full px-1.5 py-0.5 flex items-center gap-0.5 shadow-lg">
                                <Flame className="w-3 h-3 text-orange-500 fill-current" />
                                <span className="text-[10px] font-black text-orange-600 dark:text-orange-400">
                                    {user.streak}
                                </span>
                            </div>
                        </div>
                        <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors truncate max-w-[80px]">
                            {user.name.split(' ')[0]}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default PublicStreaks;
