"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Flame, Crown, Star } from "lucide-react";
import { useGamification } from "@/hooks/useGamification";
import { useUser } from "@/hooks/useAuth";

const RankIcon = ({ index }) => {
    if (index === 0) return <Crown className="w-5 h-5 text-yellow-500 fill-yellow-500/30" />;
    if (index === 1) return <Crown className="w-5 h-5 text-slate-400 fill-slate-400/30" />;
    if (index === 2) return <Crown className="w-5 h-5 text-orange-600 fill-orange-600/30" />;
    return <span className="text-sm font-black text-zinc-400 w-5 text-center">{index + 1}</span>;
};

const RowBg = ({ index }) => {
    if (index === 0) return "bg-gradient-to-r from-yellow-500/10 to-transparent border border-yellow-500/20";
    if (index === 1) return "bg-gradient-to-r from-slate-400/10 to-transparent border border-slate-400/20";
    if (index === 2) return "bg-gradient-to-r from-orange-600/10 to-transparent border border-orange-600/20";
    return "hover:bg-zinc-50 dark:hover:bg-zinc-800/50 border border-transparent";
};

const Leaderboard = () => {
    const { useLeaderboard } = useGamification();
    const { data: participants, isLoading, isError } = useLeaderboard();
    const { data: currentUser } = useUser();
    const currentUserId = currentUser?._id?.toString();

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-800/30 dark:to-zinc-900">
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                        <Trophy className="w-6 h-6 text-yellow-500" />
                        Champions
                    </h3>
                    <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-full">
                        Top 10
                    </span>
                </div>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                    Ranked by total activity points.
                </p>
            </div>

            {/* List */}
            <div className="p-3 space-y-1.5">
                {isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-3 p-3 rounded-xl animate-pulse"
                        >
                            <div className="w-5 h-5 bg-zinc-100 dark:bg-zinc-800 rounded" />
                            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 shrink-0" />
                            <div className="flex-1 space-y-1.5">
                                <div className="h-3.5 w-28 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                                <div className="h-3 w-16 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                            </div>
                            <div className="h-5 w-12 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                        </div>
                    ))
                ) : isError ? (
                    <p className="text-center text-sm text-zinc-400 py-8">Failed to load leaderboard.</p>
                ) : !participants?.length ? (
                    <p className="text-center text-sm text-zinc-400 py-8">No participants yet.</p>
                ) : (
                    <AnimatePresence>
                        {participants.slice(0, 10).map((user, index) => {
                            const isMe = user.userId?.toString() === currentUserId;
                            return (
                                <motion.div
                                    key={user.userId}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.06, ease: "easeOut" }}
                                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${RowBg({ index })} ${isMe ? "ring-2 ring-primary/30" : ""}`}
                                >
                                    {/* Rank */}
                                    <div className="w-5 flex justify-center shrink-0">
                                        <RankIcon index={index} />
                                    </div>

                                    {/* Avatar */}
                                    <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-2 border-white dark:border-zinc-700 shadow-sm shrink-0">
                                        {user.photo ? (
                                            <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center font-black text-zinc-400 text-sm">
                                                {user.name?.charAt(0)?.toUpperCase()}
                                            </div>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-1.5">
                                            <h4 className="font-bold text-zinc-900 dark:text-white text-sm truncate leading-tight">
                                                {user.name}
                                            </h4>
                                            {isMe && (
                                                <span className="text-[9px] font-black bg-primary text-white px-1.5 py-0.5 rounded-full uppercase shrink-0">
                                                    You
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary uppercase">
                                                Lv.{user.level}
                                            </span>
                                            {user.streak > 0 && (
                                                <span className="flex items-center gap-0.5 text-[10px] font-bold text-orange-500">
                                                    <Flame className="w-3 h-3 fill-current" />
                                                    {user.streak}d
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Points */}
                                    <div className="text-right shrink-0">
                                        <div className="text-base font-black text-zinc-900 dark:text-white leading-tight">
                                            {user.points.toLocaleString()}
                                        </div>
                                        <div className="text-[9px] uppercase font-bold text-zinc-400 tracking-wider">
                                            pts
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                )}
            </div>

            {/* Current user's rank if outside top 10 */}
            {currentUserId && participants && (() => {
                const myRank = participants.findIndex(u => u.userId?.toString() === currentUserId);
                const myData = participants[myRank];
                if (myRank >= 10 && myData) {
                    return (
                        <div className="mx-3 mb-3 p-3 rounded-xl bg-primary/5 border border-primary/20">
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-black text-zinc-500 w-5 text-center">{myRank + 1}</span>
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-2 border-primary/20 shrink-0">
                                    {myData.photo ? <img src={myData.photo} alt="You" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center font-black text-primary text-sm">{myData.name?.charAt(0)?.toUpperCase()}</div>}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold text-zinc-900 dark:text-white">You (#{myRank + 1})</p>
                                    <p className="text-xs text-zinc-400">Keep climbing!</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-black text-zinc-900 dark:text-white">{myData.points.toLocaleString()}</p>
                                    <p className="text-[9px] uppercase font-bold text-zinc-400">pts</p>
                                </div>
                            </div>
                        </div>
                    );
                }
                return null;
            })()}
        </div>
    );
};

export default Leaderboard;
