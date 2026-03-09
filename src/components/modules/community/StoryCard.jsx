"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Heart, Flame, Share2, BadgeCheck,
    MoreHorizontal, Pencil, Trash2, MessageCircle,
    X, Send, Image as ImageIcon, ChevronDown, ChevronUp,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useCommunity } from "@/hooks/useCommunity";
import { useUser } from "@/hooks/useAuth";
import { toast } from "sonner";
import CommentsSection from "./CommentsSection";

// ─── Edit Form ────────────────────────────────────────────────────────────────
const EditForm = ({ story, onClose }) => {
    const { useUpdateStory } = useCommunity();
    const updateMutation = useUpdateStory();
    const [content, setContent] = useState(story.content);
    const [beforeImage, setBeforeImage] = useState(story.beforeImage ?? "");
    const [afterImage, setAfterImage] = useState(story.afterImage ?? "");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!content.trim()) {
            toast.error("Content cannot be empty");
            return;
        }
        updateMutation.mutate(
            { storyId: story._id, content, beforeImage, afterImage },
            {
                onSuccess: () => {
                    toast.success("Story updated!");
                    onClose();
                },
                onError: (err) => toast.error(err?.response?.data?.message ?? "Update failed"),
            }
        );
    };

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-5 mb-5 rounded-2xl border border-primary/30 bg-zinc-50 dark:bg-zinc-800/50 overflow-hidden"
        >
            <form onSubmit={handleSubmit} className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                    <p className="text-xs font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        Edit Story
                    </p>
                    <button type="button" onClick={onClose} className="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-400">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={4}
                    className="w-full bg-white dark:bg-zinc-900 rounded-xl p-3 text-sm text-zinc-700 dark:text-zinc-300 resize-none border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                    autoFocus
                />

                <div className="grid grid-cols-2 gap-3">
                    {[["Before Photo URL", beforeImage, setBeforeImage], ["After Photo URL", afterImage, setAfterImage]].map(([label, val, setter]) => (
                        <div key={label} className="space-y-1">
                            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{label}</label>
                            <div className="relative">
                                <input
                                    type="url"
                                    value={val}
                                    onChange={(e) => setter(e.target.value)}
                                    placeholder="https://..."
                                    className="w-full bg-white dark:bg-zinc-900 rounded-xl pl-3 pr-8 py-2 text-xs text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                                />
                                <ImageIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-300" />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex gap-2 justify-end pt-1">
                    <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-all">
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={updateMutation.isPending || !content.trim()}
                        className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-primary hover:bg-primary/90 disabled:opacity-50 rounded-xl transition-all active:scale-95"
                    >
                        {updateMutation.isPending ? (
                            <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Send className="w-3.5 h-3.5" />
                        )}
                        Save
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

// ─── Story Card ───────────────────────────────────────────────────────────────
const StoryCard = ({ story, index = 0 }) => {
    const { data: currentUser } = useUser();
    const { useReactToStory, useDeleteStory } = useCommunity();
    const reactMutation = useReactToStory();
    const deleteMutation = useDeleteStory();

    const [menuOpen, setMenuOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [optimisticLikes, setOptimisticLikes] = useState(null);
    const [optimisticFire, setOptimisticFire] = useState(null);

    const currentUserId = currentUser?._id?.toString();
    const isOwner = currentUserId && story.userId?.toString() === currentUserId;

    const likesArr = optimisticLikes ?? story.reactions?.likes ?? [];
    const fireArr = optimisticFire ?? story.reactions?.fire ?? [];
    const hasLiked = currentUserId ? likesArr.some((id) => id?.toString() === currentUserId) : false;
    const hasFired = currentUserId ? fireArr.some((id) => id?.toString() === currentUserId) : false;
    const commentCount = story.comments?.length ?? 0;

    const handleReact = (type) => {
        if (!currentUser) { toast.error("Please log in to react"); return; }
        if (type === "likes") {
            const prev = story.reactions?.likes ?? [];
            setOptimisticLikes(hasLiked ? prev.filter((id) => id?.toString() !== currentUserId) : [...prev, currentUserId]);
        } else {
            const prev = story.reactions?.fire ?? [];
            setOptimisticFire(hasFired ? prev.filter((id) => id?.toString() !== currentUserId) : [...prev, currentUserId]);
        }
        reactMutation.mutate({ storyId: story._id, type }, {
            onError: () => { setOptimisticLikes(null); setOptimisticFire(null); toast.error("Failed to update reaction"); },
            onSuccess: () => { setOptimisticLikes(null); setOptimisticFire(null); },
        });
    };

    const handleDelete = () => {
        toast.custom((t) => (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-lg w-80">
                <h4 className="font-bold text-zinc-900 dark:text-white mb-2">Delete Story?</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                    This action cannot be undone. Are you sure you want to permanently delete this story?
                </p>
                <div className="flex gap-2 justify-end">
                    <button
                        onClick={() => toast.dismiss(t)}
                        className="px-3 py-1.5 text-xs font-semibold text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            toast.dismiss(t);
                            setMenuOpen(false);
                            deleteMutation.mutate(story._id, {
                                onSuccess: () => toast.success("Story deleted"),
                                onError: (err) => toast.error(err?.response?.data?.message ?? "Delete failed"),
                            });
                        }}
                        className="px-3 py-1.5 text-xs font-semibold bg-red-500 text-white hover:bg-red-600 rounded-lg transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </div>
        ), { duration: Infinity });
    };

    const timeAgo = story.createdAt
        ? formatDistanceToNow(new Date(story.createdAt), { addSuffix: true })
        : "recently";

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: index * 0.07, duration: 0.4, ease: "easeOut" }}
            className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
        >
            {/* ── Header ── */}
            <div className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/10 border-2 border-primary/20 shrink-0">
                    {story.userPhoto ? (
                        <img src={story.userPhoto} alt={story.userName} className="w-full h-full object-cover" />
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
                    <div className="flex items-center gap-2">
                        <p className="text-xs text-zinc-400 dark:text-zinc-500">{timeAgo}</p>
                        {story.updatedAt && (
                            <span className="text-[10px] text-zinc-300 dark:text-zinc-600 italic">(edited)</span>
                        )}
                    </div>
                </div>

                {/* Owner Actions Menu */}
                {isOwner && (
                    <div className="relative shrink-0">
                        <button
                            onClick={() => { setMenuOpen((p) => !p); setIsEditing(false); }}
                            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 transition-colors"
                            aria-label="Story options"
                        >
                            <MoreHorizontal className="w-5 h-5" />
                        </button>

                        <AnimatePresence>
                            {menuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: -4 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, y: -4 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 top-10 z-20 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl shadow-xl overflow-hidden min-w-[140px]"
                                >
                                    <button
                                        onClick={() => { setIsEditing(true); setMenuOpen(false); setShowComments(false); }}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
                                    >
                                        <Pencil className="w-4 h-4 text-primary" />
                                        Edit Story
                                    </button>
                                    <div className="h-px bg-zinc-100 dark:bg-zinc-700 mx-3" />
                                    <button
                                        onClick={handleDelete}
                                        disabled={deleteMutation.isPending}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Delete
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            {/* ── Content ── */}
            {!isEditing && (
                <div className="px-5 pb-4">
                    <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed whitespace-pre-line">
                        {story.content}
                    </p>
                </div>
            )}

            {/* ── Edit Form ── */}
            <AnimatePresence>
                {isEditing && (
                    <EditForm story={story} onClose={() => setIsEditing(false)} />
                )}
            </AnimatePresence>

            {/* ── Before/After Images ── */}
            {!isEditing && (story.beforeImage || story.afterImage) && (
                <div className={`px-5 pb-5 grid gap-3 ${story.beforeImage && story.afterImage ? "grid-cols-2" : "grid-cols-1"}`}>
                    {story.beforeImage && (
                        <div className="relative group overflow-hidden rounded-2xl">
                            <img src={story.beforeImage} alt="Before" className="w-full aspect-square object-cover border border-zinc-100 dark:border-zinc-800 group-hover:scale-105 transition-transform duration-500" />
                            <span className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Before</span>
                        </div>
                    )}
                    {story.afterImage && (
                        <div className="relative group overflow-hidden rounded-2xl">
                            <img src={story.afterImage} alt="After" className="w-full aspect-square object-cover border border-zinc-100 dark:border-zinc-800 group-hover:scale-105 transition-transform duration-500" />
                            <span className="absolute top-2 left-2 bg-primary/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">After ✨</span>
                        </div>
                    )}
                </div>
            )}

            {/* ── Divider ── */}
            <div className="mx-5 border-t border-zinc-100 dark:border-zinc-800" />

            {/* ── Reaction Bar ── */}
            <div className="px-4 pt-3 pb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Like */}
                    <button
                        onClick={() => handleReact("likes")}
                        disabled={reactMutation.isPending}
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95 ${hasLiked ? "bg-red-50 dark:bg-red-500/10 text-red-500 border border-red-200 dark:border-red-500/20" : "bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-red-300 hover:text-red-500"}`}
                    >
                        <Heart className={`w-4 h-4 ${hasLiked ? "fill-current" : ""}`} />
                        <span>{likesArr.length}</span>
                    </button>

                    {/* Fire */}
                    <button
                        onClick={() => handleReact("fire")}
                        disabled={reactMutation.isPending}
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95 ${hasFired ? "bg-orange-50 dark:bg-orange-500/10 text-orange-500 border border-orange-200 dark:border-orange-500/20" : "bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-orange-300 hover:text-orange-500"}`}
                    >
                        <Flame className={`w-4 h-4 ${hasFired ? "fill-current" : ""}`} />
                        <span>{fireArr.length}</span>
                    </button>

                    {/* Comments toggle */}
                    <button
                        onClick={() => setShowComments((p) => !p)}
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 active:scale-95 border ${showComments ? "bg-blue-50 dark:bg-blue-500/10 text-blue-500 border-blue-200 dark:border-blue-500/20" : "bg-zinc-50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:border-blue-300 hover:text-blue-500"}`}
                    >
                        <MessageCircle className="w-4 h-4" />
                        <span>{commentCount}</span>
                        {showComments ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                </div>

                {/* Share */}
                <button
                    onClick={() => { navigator.clipboard?.writeText(window.location.href); toast.success("Link copied!"); }}
                    className="p-2 text-zinc-400 hover:text-primary transition-colors rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    aria-label="Share story"
                >
                    <Share2 className="w-4 h-4" />
                </button>
            </div>

            {/* ── Comments Section ── */}
            <AnimatePresence>
                {showComments && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                    >
                        <div className="mx-5 mb-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                            <CommentsSection story={story} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default StoryCard;
