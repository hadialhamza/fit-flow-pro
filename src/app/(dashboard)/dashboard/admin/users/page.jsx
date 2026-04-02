"use client";

import React, { useState } from "react";
import { useAllUsers, useUpdateUserRole } from "@/hooks/useAdmin";
import { Card } from "@/components/ui/Card";
import {
    Search,
    MoreVertical,
    Shield,
    User as UserIcon,
    Mail,
    Calendar,
    Filter,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    ShieldCheck,
    ShieldAlert,
    Ban,
    Bell,
    UserX,
    Target
} from "lucide-react";
import Loader from "@/components/ui/Loader";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { customToast } from "@/components/ui/customToast";

export default function AdminUserManagementPage() {
    const [page, setPage] = useState(1);
    const { data: usersData, isLoading, error } = useAllUsers(page, 10);
    const { mutate: updateRole, isLoading: isUpdating } = useUpdateUserRole();
    const [searchQuery, setSearchQuery] = useState("");

    if (isLoading) return <Loader fullScreen={false} />;
    if (error) return <div className="p-8 text-destructive">Error: {error.message}</div>;
    
    // The API returns the data directly through the hook
    const users = usersData?.users || [];
    const totalPages = usersData?.totalPages || usersData?.pagination?.pages || 1;
    const totalUsers = usersData?.totalUsers || usersData?.pagination?.total || 0;

    if (!isLoading && users.length === 0) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center p-8 bg-card/40 backdrop-blur-xl border border-dashed border-border/50 rounded-[3rem] text-center">
                <div className="bg-primary/10 p-6 rounded-full mb-6">
                    <UserX className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-2xl font-black mb-2">No Registered Entities</h3>
                <p className="text-muted-foreground max-w-sm italic">The system database is currently empty or matching no data segments for your request.</p>
            </div>
        );
    }

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleRoleChange = (userId, currentRole) => {
        const nextRole = currentRole === 'admin' ? 'user' : 'admin';
        customToast.confirm(
            "Security Update",
            `Promote this user to ${nextRole.toUpperCase()} level?`,
            () => updateRole({ userId, role: nextRole })
        );
    };

    const handleSuspend = (userId, currentRole) => {
        const nextRole = currentRole === 'suspended' ? 'user' : 'suspended';
        const action = currentRole === 'suspended' ? 'Unsuspend' : 'Suspend';
        customToast.confirm(
            "Account Protocol",
            `${action} this user's system access?`,
            () => updateRole({ userId, role: nextRole })
        );
    };

    const handleBan = (userId, currentRole) => {
        const nextRole = currentRole === 'banned' ? 'user' : 'banned';
        const action = currentRole === 'banned' ? 'Unban' : 'Ban';
        customToast.confirm(
            "Critical Enforcement",
            `${action} this user from the entire ecosystem?`,
            () => updateRole({ userId, role: nextRole })
        );
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-8">
            <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-1">
                        <ShieldAlert className="h-4 w-4" /> System Control center
                    </div>
                    <h1 className="text-3xl font-black tracking-tight">User Ecosystem</h1>
                    <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Manage {totalUsers} registered data entities</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search by name/email..."
                            className="w-full h-11 bg-card/50 border border-border/50 rounded-xl pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            <Card className="border-border/50 bg-card/40 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border/50 bg-muted/20">
                                <th className="px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">User Entity</th>
                                <th className="px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">System Role</th>
                                <th className="px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Verification</th>
                                <th className="px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Goal</th>
                                <th className="px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Registered</th>
                                <th className="px-6 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground text-right">System Controls</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {filteredUsers.map((user, index) => (
                                    <motion.tr
                                        key={user._id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="border-b border-border/10 hover:bg-primary/5 transition-colors group"
                                    >
                                        <td className="px-6 py-1.5">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 flex items-center justify-center overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-500 shadow-lg shadow-primary/5">
                                                    {user.profilePicture ? (
                                                        <img src={user.profilePicture} alt="" className="h-full w-full object-cover" />
                                                    ) : (
                                                        <UserIcon className="h-5 w-5 text-primary/60" />
                                                    )}
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="font-bold text-xs truncate group-hover:text-primary transition-colors">{user.name}</div>
                                                    <div className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5 font-medium truncate">
                                                        <Mail className="h-3 w-3" /> {user.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-1.5">
                                            <div className={cn(
                                                "inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all duration-300",
                                                user.role === 'admin' && "bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/5",
                                                user.role === 'suspended' && "bg-orange-500/10 text-orange-500 border border-orange-500/20 shadow-lg shadow-orange-500/5",
                                                user.role === 'banned' && "bg-red-500/10 text-red-500 border border-red-500/20 shadow-lg shadow-red-500/5",
                                                !['admin', 'suspended', 'banned'].includes(user.role) && "bg-muted text-muted-foreground border border-border/50"
                                            )}>
                                                {user.role === 'admin' ? <ShieldCheck className="h-3 w-3" /> : user.role === 'suspended' ? <UserX className="h-3 w-3" /> : user.role === 'banned' ? <Ban className="h-3 w-3" /> : <Shield className="h-3 w-3" />}
                                                {user.role}
                                            </div>
                                        </td>
                                        <td className="px-6 py-1.5">
                                            {user.isVerified ? (
                                                <div className="flex items-center gap-2 text-green-500 text-[9px] font-bold">
                                                    <CheckCircle2 className="h-3.5 w-3.5" /> VERIFIED
                                                </div>
                                            ) : (
                                                <div className="flex items-center gap-2 text-orange-500 text-[9px] font-bold">
                                                    <ShieldAlert className="h-3.5 w-3.5" /> PENDING
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-1.5">
                                            <div className="flex items-center gap-2">
                                                <Target className="h-3.5 w-3.5 text-primary/60" />
                                                <span className="text-[10px] font-black uppercase tracking-wider text-foreground">
                                                    {user.fitnessGoal?.goalType || "Not Set"}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-1.5">
                                            <div className="flex items-center gap-2 text-muted-foreground text-[9px] font-bold uppercase whitespace-nowrap">
                                                <Calendar className="h-3 w-3" />
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-1.5">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    className="p-2 rounded-lg bg-card hover:bg-blue-500/10 hover:text-blue-500 border border-border/50 transition-all"
                                                    title="Send Notification"
                                                >
                                                    <Bell className="h-3.5 w-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => handleSuspend(user._id, user.role)}
                                                    disabled={isUpdating}
                                                    className={cn(
                                                        "p-2 rounded-lg transition-all border border-border/50 shadow-md transform active:scale-95",
                                                        user.role === 'suspended'
                                                            ? "bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/20 hover:bg-orange-600"
                                                            : "bg-card hover:bg-orange-500/10 hover:text-orange-500 hover:border-orange-500/30 hover:scale-110"
                                                    )}
                                                    title={user.role === 'suspended' ? "Unsuspend Account" : "Suspend Account"}
                                                >
                                                    <UserX className="h-3.5 w-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => handleBan(user._id, user.role)}
                                                    disabled={isUpdating}
                                                    className={cn(
                                                        "p-2 rounded-lg transition-all border border-border/50 shadow-md transform active:scale-95",
                                                        user.role === 'banned'
                                                            ? "bg-red-500 text-white border-red-500 shadow-lg shadow-red-500/20 hover:bg-red-600"
                                                            : "bg-card hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/30 hover:scale-110"
                                                    )}
                                                    title={user.role === 'banned' ? "Unban User" : "Ban User"}
                                                >
                                                    <Ban className="h-3.5 w-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => handleRoleChange(user._id, user.role)}
                                                    disabled={isUpdating}
                                                    className={cn(
                                                        "p-2 rounded-lg transition-all border border-border/50 shadow-md transform active:scale-95",
                                                        user.role === 'admin'
                                                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 hover:bg-destructive hover:border-destructive hover:shadow-destructive/20"
                                                            : "bg-card hover:bg-primary/10 hover:text-primary hover:border-primary/30 hover:scale-110"
                                                    )}
                                                    title={user.role === 'admin' ? "Revoke Admin" : "Make Admin"}
                                                >
                                                    {user.role === 'admin' ? <ShieldAlert className="h-3.5 w-3.5 animate-pulse" /> : <ShieldCheck className="h-3.5 w-3.5" />}
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                <div className="px-6 py-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/5">
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                        Page {page} of {totalPages} — {totalUsers} total
                    </div>
                    <div className="flex items-center gap-1.5">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            className="h-8 w-8 flex items-center justify-center rounded-lg border border-border/50 hover:bg-muted disabled:opacity-30 transition-all"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <div className="flex gap-1">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setPage(i + 1)}
                                    className={cn(
                                        "h-8 w-8 flex items-center justify-center rounded-lg text-[10px] font-bold transition-all",
                                        page === i + 1 ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" : "hover:bg-muted text-muted-foreground"
                                    )}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <button
                            disabled={page === totalPages}
                            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                            className="h-8 w-8 flex items-center justify-center rounded-lg border border-border/50 hover:bg-muted disabled:opacity-30 transition-all"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </Card>
        </div>
    );
}
