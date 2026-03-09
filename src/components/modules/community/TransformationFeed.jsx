"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Image as ImageIcon, X, Send, LogIn } from "lucide-react";
import StoryCard from "./StoryCard";
import { useCommunity } from "@/hooks/useCommunity";
import { useUser } from "@/hooks/useAuth";
import { toast } from "sonner";
import Link from "next/link";

const SkeletonCard = () => (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4 animate-pulse">
        <div className="flex gap-4 items-center">
            <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800" />
            <div className="flex-1 space-y-2">
                <div className="h-4 w-32 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
                <div className="h-3 w-20 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
            </div>
        </div>
        <div className="space-y-2">
            <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full" />
            <div className="h-3 w-3/4 bg-zinc-100 dark:bg-zinc-800 rounded-full" />
        </div>
        <div className="grid grid-cols-2 gap-3">
            <div className="aspect-square rounded-2xl bg-zinc-100 dark:bg-zinc-800" />
            <div className="aspect-square rounded-2xl bg-zinc-100 dark:bg-zinc-800" />
        </div>
    </div>
);

const TransformationFeed = () => {
    const { data: user } = useUser();
    const { useStories, useCreateStory } = useCommunity();
    const { data: stories, isLoading, isError, refetch } = useStories();
    const createMutation = useCreateStory();

    const [isPosting, setIsPosting] = useState(false);
    const [content, setContent] = useState("");
    const [beforeImage, setBeforeImage] = useState("");
    const [afterImage, setAfterImage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!content.trim()) {
            toast.error("Please write something about your journey!");
            return;
        }

        createMutation.mutate(
            { content, beforeImage, afterImage },
            {
                onSuccess: () => {
                    toast.success("🎉 Your story has been shared with the community!");
                    setIsPosting(false);
                    setContent("");
                    setBeforeImage("");
                    setAfterImage("");
                },
                onError: (error) => {
                    toast.error(error?.response?.data?.message ?? "Failed to post story. Please try again.");
                },
            }
        );
    };

    return (
        <div className="space-y-6">
            {/* Create Story Box */}
            <AnimatePresence mode="wait">
                {!isPosting ? (
                    <motion.div
                        key="prompt"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                    >
                        {user ? (
                            <button
                                onClick={() => setIsPosting(true)}
                                className="w-full flex items-center gap-4 p-5 bg-white dark:bg-zinc-900 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl text-left hover:border-primary hover:shadow-md transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/10 shrink-0 flex items-center justify-center text-primary font-black text-lg border-2 border-primary/20">
                                    {user.photo ? (
                                        <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        user.name?.charAt(0)?.toUpperCase()
                                    )}
                                </div>
                                <div className="flex-1">
                                    <p className="text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors text-sm font-medium">
                                        Share your transformation story...
                                    </p>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                                    <Plus className="w-4 h-4 text-primary group-hover:text-white" />
                                </div>
                            </button>
                        ) : (
                            <div className="flex items-center gap-4 p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl">
                                <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 shrink-0 flex items-center justify-center">
                                    <LogIn className="w-5 h-5 text-zinc-400" />
                                </div>
                                <p className="text-zinc-500 dark:text-zinc-400 text-sm flex-1">
                                    <Link href="/login" className="text-primary font-semibold hover:underline">
                                        Log in
                                    </Link>{" "}
                                    to share your success story with the community.
                                </p>
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        className="bg-white dark:bg-zinc-900 rounded-3xl border border-primary/30 shadow-xl shadow-primary/5 overflow-hidden"
                    >
                        <form onSubmit={handleSubmit}>
                            {/* Form Header */}
                            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/20 flex items-center justify-center text-primary font-black">
                                        {user?.photo ? (
                                            <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
                                        ) : (
                                            user?.name?.charAt(0)?.toUpperCase()
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-zinc-900 dark:text-white">{user?.name}</p>
                                        <p className="text-xs text-zinc-400">Sharing a success story</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsPosting(false)}
                                    className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Textarea */}
                            <div className="px-6 pt-4">
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="What did you achieve? Share your journey, challenges you overcame, and what kept you going..."
                                    className="w-full h-36 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 p-4 text-sm text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 border border-transparent transition-all"
                                    autoFocus
                                />
                                <p className="text-xs text-zinc-400 mt-1 text-right">{content.length} chars</p>
                            </div>

                            {/* Image URLs */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-6 pt-2 pb-4">
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
                                        Before Photo (URL)
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="url"
                                            value={beforeImage}
                                            onChange={(e) => setBeforeImage(e.target.value)}
                                            placeholder="https://..."
                                            className="w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-xl pl-4 pr-10 py-3 text-sm text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                                        />
                                        <ImageIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-300" />
                                    </div>
                                    {beforeImage && (
                                        <img src={beforeImage} alt="Before preview" className="w-full h-24 object-cover rounded-xl" onError={() => setBeforeImage("")} />
                                    )}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
                                        After Photo (URL)
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="url"
                                            value={afterImage}
                                            onChange={(e) => setAfterImage(e.target.value)}
                                            placeholder="https://..."
                                            className="w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-xl pl-4 pr-10 py-3 text-sm text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                                        />
                                        <ImageIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-300" />
                                    </div>
                                    {afterImage && (
                                        <img src={afterImage} alt="After preview" className="w-full h-24 object-cover rounded-xl" onError={() => setAfterImage("")} />
                                    )}
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="px-6 pb-6 flex items-center justify-between">
                                <p className="text-xs text-zinc-400">Your story will inspire others to keep going 💪</p>
                                <button
                                    type="submit"
                                    disabled={createMutation.isPending || !content.trim()}
                                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-2xl transition-all active:scale-95 shadow-md shadow-primary/20"
                                >
                                    {createMutation.isPending ? (
                                        <span className="flex items-center gap-2">
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Posting...
                                        </span>
                                    ) : (
                                        <>
                                            Inspire Others
                                            <Send className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Stories Feed */}
            {isLoading ? (
                <div className="space-y-6">
                    {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
                </div>
            ) : isError ? (
                <div className="text-center py-16 rounded-3xl bg-white dark:bg-zinc-900 border border-red-100 dark:border-red-900/30">
                    <p className="text-zinc-500 dark:text-zinc-400 mb-4">Could not load stories.</p>
                    <button
                        onClick={() => refetch()}
                        className="px-6 py-2 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary/90"
                    >
                        Try Again
                    </button>
                </div>
            ) : stories?.length === 0 ? (
                <div className="text-center py-20 rounded-[2.5rem] bg-white dark:bg-zinc-900 border-2 border-dashed border-zinc-200 dark:border-zinc-800">
                    <div className="text-5xl mb-4">🏆</div>
                    <h5 className="text-xl font-bold text-zinc-700 dark:text-zinc-300">No stories yet</h5>
                    <p className="text-zinc-400 mt-2 text-sm">Be the first to share your transformation!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {stories.map((story, index) => (
                        <StoryCard key={story._id} story={story} index={index} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TransformationFeed;
