"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Trash2, MessageCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useCommunity } from "@/hooks/useCommunity";
import { useUser } from "@/hooks/useAuth";
import { toast } from "sonner";

const CommentsSection = ({ story }) => {
    const { data: currentUser } = useUser();
    const { useAddComment, useDeleteComment } = useCommunity();
    const addCommentMutation = useAddComment();
    const deleteCommentMutation = useDeleteComment();

    const [text, setText] = useState("");

    const currentUserId = currentUser?._id?.toString();
    const storyOwnerId = story.userId?.toString();
    const comments = story.comments ?? [];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        if (!currentUser) {
            toast.error("Please log in to comment");
            return;
        }

        addCommentMutation.mutate(
            { storyId: story._id, text },
            {
                onSuccess: () => setText(""),
                onError: () => toast.error("Failed to post comment"),
            }
        );
    };

    const handleDelete = (commentId) => {
        toast.custom((t) => (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-lg w-80">
                <h4 className="font-bold text-zinc-900 dark:text-white mb-2">Delete Comment?</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                    Are you sure you want to permanently delete this comment?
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
                            deleteCommentMutation.mutate(
                                { storyId: story._id, commentId },
                                { onError: () => toast.error("Failed to delete comment") }
                            );
                        }}
                        className="px-3 py-1.5 text-xs font-semibold bg-red-500 text-white hover:bg-red-600 rounded-lg transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </div>
        ), { duration: Infinity });
    };

    return (
        <div className="px-5 pb-5 space-y-4">
            {/* Comment Input */}
            {currentUser ? (
                <form onSubmit={handleSubmit} className="flex items-center gap-3">
                    {/* Mini Avatar */}
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20 shrink-0 flex items-center justify-center text-primary text-xs font-black">
                        {currentUser.profilePicture ? (
                            <img src={currentUser.profilePicture} alt="Me" className="w-full h-full object-cover" />
                        ) : (
                            currentUser.name?.charAt(0)?.toUpperCase()
                        )}
                    </div>
                    <div className="flex-1 flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 rounded-full pl-4 pr-2 py-1.5 border border-zinc-200 dark:border-zinc-700 focus-within:border-primary/50 transition-colors">
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Write a comment..."
                            className="flex-1 bg-transparent text-sm text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 focus:outline-none"
                        />
                        <button
                            type="submit"
                            disabled={addCommentMutation.isPending || !text.trim()}
                            className="w-7 h-7 flex items-center justify-center rounded-full bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed text-white shrink-0 transition-all active:scale-90"
                            aria-label="Post comment"
                        >
                            {addCommentMutation.isPending ? (
                                <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <Send className="w-3.5 h-3.5" />
                            )}
                        </button>
                    </div>
                </form>
            ) : (
                <p className="text-xs text-zinc-400 text-center py-1">
                    Log in to join the conversation
                </p>
            )}

            {/* Comments List */}
            <AnimatePresence>
                {comments.length === 0 ? (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs text-zinc-400 text-center py-2"
                    >
                        No comments yet. Be the first!
                    </motion.p>
                ) : (
                    <div className="space-y-3 max-h-72 overflow-y-auto pr-1 thin-scrollbar">
                        {comments.map((comment) => {
                            const isCommentOwner = comment.userId?.toString() === currentUserId;
                            const isStoryOwner = currentUserId === storyOwnerId;
                            const canDelete = isCommentOwner || isStoryOwner;

                            return (
                                <motion.div
                                    key={comment._id?.toString()}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8, height: 0 }}
                                    className="flex items-start gap-3 group"
                                >
                                    {/* Avatar */}
                                    <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shrink-0 flex items-center justify-center text-xs font-bold text-zinc-400">
                                        {comment.userPhoto ? (
                                            <img src={comment.userPhoto} alt={comment.userName} className="w-full h-full object-cover" />
                                        ) : (
                                            comment.userName?.charAt(0)?.toUpperCase()
                                        )}
                                    </div>

                                    {/* Bubble */}
                                    <div className="flex-1 min-w-0">
                                        <div className="inline-block max-w-full bg-zinc-100 dark:bg-zinc-800 rounded-2xl rounded-tl-sm px-3 py-2">
                                            <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300 leading-tight">
                                                {comment.userName}
                                            </p>
                                            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5 break-words">
                                                {comment.text}
                                            </p>
                                        </div>
                                        <p className="text-[10px] text-zinc-400 mt-1 ml-3">
                                            {comment.createdAt
                                                ? formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })
                                                : "just now"}
                                        </p>
                                    </div>

                                    {/* Delete */}
                                    {canDelete && (
                                        <button
                                            onClick={() => handleDelete(comment._id?.toString())}
                                            disabled={deleteCommentMutation.isPending}
                                            className="p-1.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-50 dark:hover:bg-red-900/20 text-zinc-300 hover:text-red-500 transition-all shrink-0 mt-1"
                                            aria-label="Delete comment"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CommentsSection;
