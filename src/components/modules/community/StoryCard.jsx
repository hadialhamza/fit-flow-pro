"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Flame, Share2, BadgeCheck } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useCommunity } from "@/hooks/useCommunity";
import { useUser } from "@/hooks/useAuth";
import { toast } from "sonner";

const StoryCard = ({ story, index = 0 }) => {
    const { data: currentUser } = useUser();
    const { useReactToStory } = useCommunity();
    const reactMutation = useReactToStory();
    const [optimisticLikes, setOptimisticLikes] = useState(null);
    const [optimisticFire, setOptimisticFire] = useState(null);

    const currentUserId = currentUser?._id?.toString();

    // Compute reaction counts (prefer optimistic if available)
    const likesArr = optimisticLikes ?? story.reactions?.likes ?? [];
    const fireArr = optimisticFire ?? story.reactions?.fire ?? [];
    const hasLiked = currentUserId ? likesArr.some((id) => id?.toString() === currentUserId) : false;
    const hasFired = currentUserId ? fireArr.some((id) => id?.toString() === currentUserId) : false;

    const handleReact = (type) => {
        if (!currentUser) {
            toast.error("Please log in to react to stories");
            return;
        }

        // Optimistic update
        if (type === "likes") {
            const prev = story.reactions?.likes ?? [];
            setOptimisticLikes(
                hasLiked
                    ? prev.filter((id) => id?.toString() !== currentUserId)
                    : [...prev, currentUserId]
            );
        } else {
            const prev = story.reactions?.fire ?? [];
            setOptimisticFire(
                hasFired
                    ? prev.filter((id) => id?.toString() !== currentUserId)
                    : [...prev, currentUserId]
            );
        }

        reactMutation.mutate(
            { storyId: story._id, type },
            {
                onError: () => {
                    // Revert optimistic updates on error
                    setOptimisticLikes(null);
                    setOptimisticFire(null);
                    toast.error("Failed to update reaction");
                },
                onSuccess: () => {
                    // Clear optimistic state after real data refreshes
                    setOptimisticLikes(null);
                    setOptimisticFire(null);
                },
            }
        );
    };

    const timeAgo = story.createdAt
        ? formatDistanceToNow(new Date(story.createdAt), { addSuffix: true })
        : "recently";

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.4, ease: "easeOut" }}
            className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
        >
            {/* Header */}
            <div className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/20 shrink-0">
                    {story.userPhoto ? (
                        <img
                            src={story.userPhoto}
                            alt={story.userName}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-primary font-black text-lg">
                            {story.userName?.charAt(0)?.toUpperCase()}
                        </div>
                    )}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                        <h4 className="font-bold text-zinc-900 dark:text-white leading-tight truncate">
                            {story.userName}
                        </h4>
                        <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
                    </div>
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-0.5">{timeAgo}</p>
                </div>
            </div>

            {/* Content */}
            <div className="px-5 pb-4">
                <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
                    {story.content}
                </p>
            </div>

            {/* Before/After Images */}
            {(story.beforeImage || story.afterImage) && (
                <div className={`px-5 pb-5 grid gap-3 ${story.beforeImage && story.afterImage ? "grid-cols-2" : "grid-cols-1"}`}>
                    {story.beforeImage && (
                        <div className="relative group overflow-hidden rounded-2xl">
                            <img
                                src={story.beforeImage}
                                alt="Before"
                                className="w-full aspect-square object-cover border border-zinc-100 dark:border-zinc-800 group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                                Before
                            </span>
                        </div>
                    )}
                    {story.afterImage && (
                        <div className="relative group overflow-hidden rounded-2xl">
                            <img
                                src={story.afterImage}
                                alt="After"
                                className="w-full aspect-square object-cover border border-zinc-100 dark:border-zinc-800 group-hover:scale-105 transition-transform duration-500"
                            />
                            <span className="absolute top-2 left-2 bg-primary/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                                After ✨
                            </span>
                        </div>
                    )}
                </div>
            )}

            {/* Divider */}
            <div className="mx-5 border-t border-zinc-100 dark:border-zinc-800" />

            {/* Reactions */}
            <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Like */}
                    <button
                        onClick={() => handleReact("likes")}
                        disabled={reactMutation.isPending}
                        aria-label="Like this story"
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95 ${hasLiked
                                ? "bg-red-50 dark:bg-red-500/10 text-red-500 border border-red-200 dark:border-red-500/20"
                                : "bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-red-300 hover:text-red-500"
                            }`}
                    >
                        <Heart className={`w-4 h-4 ${hasLiked ? "fill-current" : ""}`} />
                        <span>{likesArr.length}</span>
                    </button>

                    {/* Fire */}
                    <button
                        onClick={() => handleReact("fire")}
                        disabled={reactMutation.isPending}
                        aria-label="Fire react to this story"
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95 ${hasFired
                                ? "bg-orange-50 dark:bg-orange-500/10 text-orange-500 border border-orange-200 dark:border-orange-500/20"
                                : "bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-orange-300 hover:text-orange-500"
                            }`}
                    >
                        <Flame className={`w-4 h-4 ${hasFired ? "fill-current" : ""}`} />
                        <span>{fireArr.length}</span>
                    </button>
                </div>

                <button
                    onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        toast.success("Link copied!");
                    }}
                    className="p-2 text-zinc-400 hover:text-primary transition-colors rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    aria-label="Share story"
                >
                    <Share2 className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );
};

export default StoryCard;
