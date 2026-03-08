"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Image as ImageIcon, X, Send } from "lucide-react";
import StoryCard from "./StoryCard";
import { useCommunity } from "@/hooks/useCommunity";
import { useUser } from "@/hooks/useAuth";

const TransformationFeed = () => {
    const { data: user } = useUser();
    const { useStories, useCreateStory } = useCommunity();
    const { data: stories, isLoading } = useStories();
    const createMutation = useCreateStory();

    const [isPosting, setIsPosting] = useState(false);
    const [content, setContent] = useState("");
    const [beforeImage, setBeforeImage] = useState("");
    const [afterImage, setAfterImage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        createMutation.mutate({
            content,
            beforeImage,
            afterImage,
        }, {
            onSuccess: () => {
                setIsPosting(false);
                setContent("");
                setBeforeImage("");
                setAfterImage("");
            }
        });
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-64 bg-zinc-100 dark:bg-zinc-800 rounded-3xl animate-pulse" />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Create Story Toggle */}
            <AnimatePresence mode="wait">
                {!isPosting ? (
                    <motion.button
                        key="button"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => setIsPosting(true)}
                        className="w-full bg-white dark:bg-zinc-900 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 flex items-center justify-center gap-3 text-zinc-500 hover:text-primary hover:border-primary transition-all group"
                    >
                        <div className="w-10 h-10 rounded-full bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                            <Plus className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-lg">Share your success story...</span>
                    </motion.button>
                ) : (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="bg-white dark:bg-zinc-900 rounded-[2rem] border border-primary/20 shadow-xl overflow-hidden"
                    >
                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="font-black text-zinc-900 dark:text-white uppercase tracking-wider text-sm">
                                    New Success Story
                                </h4>
                                <button
                                    type="button"
                                    onClick={() => setIsPosting(false)}
                                    className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full text-zinc-400"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="What did you achieve today? Tell the community about your journey..."
                                className="w-full h-32 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-4 text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-primary/50 border-none resize-none transition-all"
                            />

                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-zinc-400 uppercase ml-2">Before Image (URL)</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={beforeImage}
                                            onChange={(e) => setBeforeImage(e.target.value)}
                                            placeholder="https://..."
                                            className="w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-xl px-4 py-3 text-xs border-none focus:ring-2 focus:ring-primary/50"
                                        />
                                        <ImageIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-zinc-400 uppercase ml-2">After Image (URL)</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={afterImage}
                                            onChange={(e) => setAfterImage(e.target.value)}
                                            placeholder="https://..."
                                            className="w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-xl px-4 py-3 text-xs border-none focus:ring-2 focus:ring-primary/50"
                                        />
                                        <ImageIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end mt-6">
                                <button
                                    type="submit"
                                    disabled={createMutation.isPending || !content.trim()}
                                    className="bg-primary hover:bg-primary/90 text-white font-black px-8 py-3 rounded-2xl flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-primary/20 active:scale-95"
                                >
                                    {createMutation.isPending ? "Posting..." : (
                                        <>
                                            Inspire Others
                                            <Send className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Stories Feed */}
            <div className="space-y-6">
                {stories?.map((story) => (
                    <StoryCard key={story._id} story={story} />
                ))}

                {stories?.length === 0 && (
                    <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-800/20 rounded-[3rem] border-2 border-dashed border-zinc-200 dark:border-zinc-800">
                        <h5 className="text-xl font-bold text-zinc-400">Be the first to share a success story!</h5>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TransformationFeed;
