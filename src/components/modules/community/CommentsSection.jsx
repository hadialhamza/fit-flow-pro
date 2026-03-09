"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Trash2, MessageCircle, Reply, CornerDownRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useCommunity } from "@/hooks/useCommunity";
import { useUser } from "@/hooks/useAuth";
import { toast } from "sonner";

// ─── Reply Component ──────────────────────────────────────────────────────────
const ReplyItem = ({ reply, commentId, storyId, currentUserId, storyOwnerId, commentOwnerId }) => {
    const { useDeleteReply } = useCommunity();
    const deleteReplyMutation = useDeleteReply();

    const isReplyOwner = reply.userId?.toString() === currentUserId;
    const isStoryOwner = currentUserId === storyOwnerId;
    const isCommentOwner = currentUserId === commentOwnerId;
    const canDelete = isReplyOwner || isStoryOwner || isCommentOwner;

    const handleDelete = () => {
        toast.custom((t) => (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-lg w-80">
                <h4 className="font-bold text-zinc-900 dark:text-white mb-2">Delete Reply?</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                    Are you sure you want to permanently delete this reply?
                </p>
                <div className="flex gap-2 justify-end">
                    <button onClick={() => toast.dismiss(t)} className="px-3 py-1.5 text-xs font-semibold text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">Cancel</button>
                    <button
                        onClick={() => {
                            toast.dismiss(t);
                            deleteReplyMutation.mutate({ storyId, commentId, replyId: reply._id?.toString() });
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
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-2 pt-2 ml-8 group">
            <CornerDownRight className="w-3.5 h-3.5 text-zinc-300 mt-2 shrink-0" />
            <div className="w-6 h-6 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shrink-0 flex items-center justify-center text-[10px] font-bold text-zinc-400">
                {reply.userPhoto ? <img src={reply.userPhoto} alt={reply.userName} className="w-full h-full object-cover" /> : reply.userName?.charAt(0)?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
                <div className="inline-block max-w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl px-3 py-1.5 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 mr-2">{reply.userName}</span>
                    <span className="text-xs text-zinc-600 dark:text-zinc-400 break-words">{reply.text}</span>
                </div>
                <div className="flex items-center gap-3 mt-0.5 ml-2">
                    <span className="text-[9px] text-zinc-400">
                        {reply.createdAt ? formatDistanceToNow(new Date(reply.createdAt), { addSuffix: true }) : "just now"}
                    </span>
                    {canDelete && (
                        <button onClick={handleDelete} className="text-[9px] font-bold text-red-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                            Delete
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

// ─── Main Comments Section ─────────────────────────────────────────────────────
const CommentsSection = ({ story }) => {
    const { data: currentUser } = useUser();
    const { useAddComment, useDeleteComment, useAddReply } = useCommunity();
    const addCommentMutation = useAddComment();
    const deleteCommentMutation = useDeleteComment();
    const addReplyMutation = useAddReply();

    const [commentText, setCommentText] = useState("");
    const [replyingTo, setReplyingTo] = useState(null); // commentId
    const [replyText, setReplyText] = useState("");

    const currentUserId = currentUser?._id?.toString();
    const storyOwnerId = story.userId?.toString();
    const comments = story.comments ?? [];

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        if (!currentUser) { toast.error("Please log in to comment"); return; }

        addCommentMutation.mutate(
            { storyId: story._id, text: commentText },
            { onSuccess: () => setCommentText("") }
        );
    };

    const handleReplySubmit = (commentId) => {
        if (!replyText.trim()) return;
        if (!currentUser) { toast.error("Please log in to reply"); return; }

        addReplyMutation.mutate(
            { storyId: story._id?.toString(), commentId: commentId?.toString(), text: replyText },
            {
                onSuccess: () => {
                    setReplyText("");
                    setReplyingTo(null);
                    toast.success("Reply posted");
                }
            }
        );
    };

    const handleDeleteComment = (commentId) => {
        toast.custom((t) => (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-lg w-80">
                <h4 className="font-bold text-zinc-900 dark:text-white mb-2">Delete Comment?</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Are you sure you want to permanently delete this comment and its replies?</p>
                <div className="flex gap-2 justify-end">
                    <button onClick={() => toast.dismiss(t)} className="px-3 py-1.5 text-xs font-semibold text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">Cancel</button>
                    <button
                        onClick={() => {
                            toast.dismiss(t);
                            deleteCommentMutation.mutate({ storyId: story._id?.toString(), commentId: commentId?.toString() });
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
            {/* Top Level Comment Input */}
            {currentUser ? (
                <form onSubmit={handleCommentSubmit} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/20 shrink-0 flex items-center justify-center text-primary text-xs font-black shadow-sm">
                        {currentUser.profilePicture ? <img src={currentUser.profilePicture} alt="Me" className="w-full h-full object-cover" /> : currentUser.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <div className="flex-1 flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 rounded-2xl pl-4 pr-2 py-2 border border-zinc-200 dark:border-zinc-700 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/5 transition-all">
                        <input
                            type="text"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder="Write a comment..."
                            className="flex-1 bg-transparent text-sm text-zinc-700 dark:text-zinc-300 placeholder:text-zinc-400 focus:outline-none"
                        />
                        <button
                            type="submit"
                            disabled={addCommentMutation.isPending || !commentText.trim()}
                            className="p-1.5 rounded-xl bg-primary text-white hover:bg-primary/90 disabled:opacity-40 transition-all active:scale-90"
                        >
                            {addCommentMutation.isPending ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send className="w-4 h-4" />}
                        </button>
                    </div>
                </form>
            ) : (
                <p className="text-xs text-zinc-400 text-center py-2 bg-zinc-50 dark:bg-zinc-800/30 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-700">Log in to join the conversation</p>
            )}

            {/* Comments List */}
            <AnimatePresence>
                {comments.length === 0 ? (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-zinc-400 text-center py-4">No comments yet. Start the conversation!</motion.p>
                ) : (
                    <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 thin-scrollbar">
                        {comments.map((comment) => {
                            const isCommentOwner = comment.userId?.toString() === currentUserId;
                            const isStoryOwner = currentUserId === storyOwnerId;
                            const canDeleteComment = isCommentOwner || isStoryOwner;

                            return (
                                <motion.div key={comment._id?.toString()} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-3">
                                    {/* Avatar */}
                                    <div className="w-9 h-9 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shrink-0 flex items-center justify-center text-xs font-black text-zinc-400 shadow-sm">
                                        {comment.userPhoto ? <img src={comment.userPhoto} alt={comment.userName} className="w-full h-full object-cover" /> : comment.userName?.charAt(0)?.toUpperCase()}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        {/* Comment Bubble */}
                                        <div className="group relative">
                                            <div className="inline-block max-w-full bg-zinc-100 dark:bg-zinc-800/80 rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-sm border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 transition-colors">
                                                <div className="flex items-center gap-2 mb-0.5">
                                                    <p className="text-xs font-black text-zinc-900 dark:text-white leading-tight">{comment.userName}</p>
                                                    <span className="text-[10px] text-zinc-400">
                                                        {comment.createdAt ? formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true }) : "just now"}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed break-words">{comment.text}</p>
                                            </div>

                                            {/* comment actions (reply, delete) */}
                                            <div className="flex items-center gap-3 mt-1 ml-1">
                                                <button
                                                    onClick={() => {
                                                        if (replyingTo === comment._id) setReplyingTo(null);
                                                        else { setReplyingTo(comment._id); setReplyText(""); }
                                                    }}
                                                    className="flex items-center gap-1 text-[10px] font-black text-zinc-500 hover:text-primary uppercase tracking-tight transition-colors"
                                                >
                                                    <Reply className="w-3 h-3" />
                                                    Reply
                                                </button>
                                                {canDeleteComment && (
                                                    <button onClick={() => handleDeleteComment(comment._id)} className="text-[10px] font-bold text-red-400 hover:text-red-500 uppercase tracking-tight transition-colors">
                                                        Delete
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        {/* Reply Input Box */}
                                        <AnimatePresence>
                                            {replyingTo === comment._id && (
                                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-3 ml-2 overflow-hidden">
                                                    <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 rounded-xl p-1.5 pl-3 border-2 border-primary/20 shadow-lg">
                                                        <input
                                                            autoFocus
                                                            type="text"
                                                            value={replyText}
                                                            onChange={(e) => setReplyText(e.target.value)}
                                                            placeholder={`Reply to ${comment.userName.split(' ')[0]}...`}
                                                            className="flex-1 bg-transparent text-xs text-zinc-700 dark:text-zinc-300 focus:outline-none"
                                                            onKeyDown={(e) => e.key === 'Enter' && handleReplySubmit(comment._id)}
                                                        />
                                                        <button
                                                            onClick={() => handleReplySubmit(comment._id)}
                                                            disabled={addReplyMutation.isPending || !replyText.trim()}
                                                            className="p-1 rounded-lg bg-primary text-white hover:bg-primary/90 disabled:opacity-40 transition-colors"
                                                        >
                                                            {addReplyMutation.isPending ? <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {/* Replies List */}
                                        {comment.replies && comment.replies.length > 0 && (
                                            <div className="mt-2 space-y-1">
                                                {comment.replies.map((reply) => (
                                                    <ReplyItem
                                                        key={reply._id?.toString()}
                                                        reply={reply}
                                                        commentId={comment._id?.toString()}
                                                        storyId={story._id?.toString()}
                                                        currentUserId={currentUserId}
                                                        storyOwnerId={storyOwnerId}
                                                        commentOwnerId={comment.userId?.toString()}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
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
