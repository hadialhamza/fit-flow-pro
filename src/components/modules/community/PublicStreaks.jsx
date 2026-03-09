"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { useGamification } from "@/hooks/useGamification";

const PublicStreaks = () => {
    const { useLeaderboard } = useGamification();
    const { data: participants, isLoading } = useLeaderboard();

    const streakUsers = participants
        ?.filter((u) => u.streak > 0)
        .sort((a, b) => b.streak - a.streak)
        .slice(0, 12);

    if (isLoading) {
        return (
            <div className="mb-10">
                <div className="h-5 w-40 bg-zinc-100 dark:bg-zinc-800 rounded-full animate-pulse mb-5" />
                <div className="flex gap-5 overflow-hidden">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                            <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 animate-pulse" />
                            <div className="h-3 w-12 bg-zinc-100 dark:bg-zinc-800 rounded-full animate-pulse" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (!streakUsers?.length) return null;

    return (
        <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
                <Flame className="w-5 h-5 text-orange-500 fill-current" />
                <h3 className="text-base font-black text-zinc-900 dark:text-white uppercase tracking-tight">
                    Hot Streaks
                </h3>
                <span className="text-xs text-zinc-400 font-medium ml-auto">
                    {streakUsers.length} active users on streak
                </span>
            </div>

            <div className="flex gap-5 overflow-x-auto pb-2 no-scrollbar">
                {streakUsers.map((user, index) => (
                    <motion.div
                        key={user.userId}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05, ease: "backOut" }}
                        className="flex flex-col items-center gap-2 shrink-0 group cursor-default"
                    >
                        {/* Avatar ring pulses based on streak */}
                        <div
                            className={`relative p-[2px] rounded-full ${user.streak >= 7
                                    ? "bg-gradient-to-br from-orange-400 to-red-500"
                                    : user.streak >= 3
                                        ? "bg-gradient-to-br from-yellow-400 to-orange-400"
                                        : "bg-gradient-to-br from-zinc-300 to-zinc-400"
                                }`}
                        >
                            <div className="w-14 h-14 rounded-full overflow-hidden bg-white dark:bg-zinc-900 p-0.5">
                                <div className="w-full h-full rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                                    {user.photo ? (
                                        <img
                                            src={user.photo}
                                            alt={user.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-base font-black text-zinc-400">
                                            {user.name?.charAt(0)?.toUpperCase()}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Streak badge */}
                            <div className="absolute -bottom-1 -right-1 flex items-center gap-0.5 bg-white dark:bg-zinc-800 border border-orange-200 dark:border-orange-800 rounded-full px-1.5 py-0.5 shadow-sm">
                                <Flame className="w-2.5 h-2.5 text-orange-500 fill-current" />
                                <span className="text-[9px] font-black text-orange-600 dark:text-orange-400">
                                    {user.streak}
                                </span>
                            </div>
                        </div>

                        <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors truncate max-w-[68px] text-center">
                            {user.name?.split(" ")[0]}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default PublicStreaks;
