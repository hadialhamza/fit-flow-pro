"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Flame, MessageCircle, Share2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useCommunity } from "@/hooks/useCommunity";

const StoryCard = ({ story }) => {
    const { useReactToStory } = useCommunity();
    const reactMutation = useReactToStory();

    const handleReact = (type) => {
        reactMutation.mutate({ storyId: story._id, type });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300"
        >
            {/* Header */}
            <div className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border-2 border-primary/20">
                    {story.userPhoto ? (
                        <img
                            src={story.userPhoto}
                            alt={story.userName}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-zinc-400">
                            {story.userName?.charAt(0)}
                        </div>
                    )}
                </div>
                <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white leading-tight">
                        {story.userName}
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {story.createdAt ? formatDistanceToNow(new Date(story.createdAt)) + " ago" : ""}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="px-5 pb-3">
                <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
                    {story.content}
                </p>
            </div>

            {/* Before/After Images */}
            {(story.beforeImage || story.afterImage) && (
                <div className="px-5 pb-5 grid grid-cols-2 gap-3">
                    {story.beforeImage && (
                        <div className="relative group">
                            <img
                                src={story.beforeImage}
                                alt="Before"
                                className="rounded-2xl w-full aspect-square object-cover border border-zinc-100 dark:border-zinc-800"
                            />
                            <span className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                Before
                            </span>
                        </div>
                    )}
                    {story.afterImage && (
                        <div className="relative group">
                            <img
                                src={story.afterImage}
                                alt="After"
                                className="rounded-2xl w-full aspect-square object-cover border border-zinc-100 dark:border-zinc-800"
                            />
                            <span className="absolute top-2 left-2 bg-primary/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                                After
                            </span>
                        </div>
                    )}
                </div>
            )}

            {/* Reactions */}
            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => handleReact("likes")}
                        className="flex items-center gap-1.5 text-zinc-500 hover:text-red-500 transition-colors group"
                    >
                        <div className={`p-2 rounded-full group-hover:bg-red-50 dark:group-hover:bg-red-500/10 transition-colors ${story.reactions?.likes?.length > 0 ? "text-red-500" : ""}`}>
                            <Heart className={`w-5 h-5 ${story.reactions?.likes?.length > 0 ? "fill-current" : ""}`} />
                        </div>
                        <span className="text-xs font-medium">{story.reactions?.likes?.length || 0}</span>
                    </button>

                    <button
                        onClick={() => handleReact("fire")}
                        className="flex items-center gap-1.5 text-zinc-500 hover:text-orange-500 transition-colors group"
                    >
                        <div className={`p-2 rounded-full group-hover:bg-orange-50 dark:group-hover:bg-orange-500/10 transition-colors ${story.reactions?.fire?.length > 0 ? "text-orange-500" : ""}`}>
                            <Flame className={`w-5 h-5 ${story.reactions?.fire?.length > 0 ? "fill-current" : ""}`} />
                        </div>
                        <span className="text-xs font-medium">{story.reactions?.fire?.length || 0}</span>
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 text-zinc-400 hover:text-primary transition-colors">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default StoryCard;
