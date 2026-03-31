"use client";

import React, { useState, useRef, useEffect } from "react";
import { useNotifications } from "@/hooks/useNotifications";
import { Bell, Check, Trash2, BellOff, MessageSquare, Trophy, Zap, Info, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const getIcon = (type) => {
    switch (type) {
        case "message": return <MessageSquare className="w-4 h-4 text-blue-500" />;
        case "badge": return <Trophy className="w-4 h-4 text-yellow-500" />;
        case "challenge": return <Zap className="w-4 h-4 text-orange-500" />;
        case "system": return <ShieldCheck className="w-4 h-4 text-purple-500" />;
        default: return <Info className="w-4 h-4 text-muted-foreground" />;
    }
};

export const NotificationCenter = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { notifications, unreadCount, markAsRead, markAllRead, isLoading } = useNotifications();
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <Button
                variant="ghost"
                size="icon"
                className="relative group rounded-xl"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Notifications"
            >
                <Bell className={cn("h-5 w-5 transition-colors", isOpen ? "text-primary" : "group-hover:text-primary")} />
                {unreadCount > 0 && (
                    <span className="absolute top-2 right-2 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-background animate-pulse" />
                )}
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-80 md:w-96 bg-background/95 backdrop-blur-xl border border-border/50 rounded-4xl shadow-2xl z-50 overflow-hidden"
                    >
                        <div className="p-6 border-b border-border/50 flex items-center justify-between bg-muted/30">
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-widest">Notifications</h3>
                                <p className="text-[10px] font-bold text-muted-foreground mt-0.5">
                                    You have {unreadCount} unread alerts
                                </p>
                            </div>
                            {unreadCount > 0 && (
                                <button
                                    onClick={() => markAllRead()}
                                    className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
                                >
                                    Mark all as read
                                </button>
                            )}
                        </div>

                        <div className="max-h-[min(400px,70vh)] overflow-y-auto no-scrollbar">
                            {isLoading ? (
                                <div className="p-12 flex flex-col items-center justify-center gap-2">
                                    <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Refreshing...</p>
                                </div>
                            ) : notifications.length === 0 ? (
                                <div className="p-12 text-center flex flex-col items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                                        <BellOff className="w-6 h-6 text-muted-foreground" />
                                    </div>
                                    <p className="text-xs font-medium text-muted-foreground italic">No notifications yet.</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-border/50">
                                    {notifications.map((notification) => (
                                        <div
                                            key={notification._id}
                                            className={cn(
                                                "p-4 flex gap-4 transition-colors hover:bg-muted/30 group relative",
                                                !notification.isRead && "bg-primary/5"
                                            )}
                                            onClick={() => !notification.isRead && markAsRead(notification._id)}
                                        >
                                            <div className="shrink-0 mt-1">
                                                <div className="w-8 h-8 rounded-xl bg-background border border-border/50 flex items-center justify-center shadow-sm">
                                                    {getIcon(notification.type)}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0 pr-6">
                                                <p className="text-xs font-black tracking-tight leading-tight">
                                                    {notification.title}
                                                </p>
                                                <p className="text-[11px] text-muted-foreground font-medium mt-1 line-clamp-2">
                                                    {notification.message}
                                                </p>
                                                <p className="text-[9px] font-bold text-muted-foreground/60 uppercase tracking-widest mt-2">
                                                    {new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                            {!notification.isRead && (
                                                <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-primary" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="p-4 border-t border-border/50 bg-muted/20 text-center">
                            <button className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
                                View all notifications
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
