"use client";

import React, { useState } from "react";
import {
    Users,
    UserCheck,
    UserX,
    Search,
    Filter,
    MoreVertical,
    ShieldCheck,
    Mail,
    Plus,
    CheckCircle2,
    XCircle,
    UserMinus,
    ExternalLink,
    Activity,
    TrendingUp,
    ChevronLeft,
    ChevronRight,
    Loader2,
    Ban
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import Loader from "@/components/ui/Loader";
import { useAllTrainers, useUpdateUserRole } from "@/hooks/useAdmin";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { customToast } from "@/components/ui/customToast";

const TrainerManagementPage = () => {
    const [page, setPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("all");

    const { data: trainersData, isLoading, error } = useAllTrainers(page, 10);
    const { mutate: updateRole, isLoading: isUpdating } = useUpdateUserRole();

    if (isLoading) return <Loader fullScreen={false} />;
    if (error) return <div className="p-8 text-destructive text-center font-bold">Error loading trainers: {error.message}</div>;

    const trainers = trainersData?.users || [];
    const pagination = trainersData?.pagination || { page: 1, pages: 1, total: 0 };

    const filteredTrainers = trainers.filter(trainer =>
        (activeTab === "all" || trainer.role === activeTab || (activeTab === "active" && trainer.role === "trainer")) &&
        (trainer.name?.toLowerCase().includes(searchQuery.toLowerCase()) || trainer.email?.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleStatusChange = (userId, newRole) => {
        customToast.confirm(
            "Security Protocol",
            `Change trainer status to ${newRole.toUpperCase()}?`,
            () => updateRole({ userId, role: newRole })
        );
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                        <UserCheck className="h-4 w-4" /> Professional Staff
                    </div>
                    <h1 className="text-3xl font-black tracking-tight">Trainer Management</h1>
                </div>
                <Button icon={<Plus className="w-4 h-4" />}>Register New Trainer</Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Trainers", value: pagination.total, icon: Users, color: "blue" },
                    { label: "Active Coaches", value: trainers.filter(t => t.role === "trainer").length, icon: CheckCircle2, color: "green" },
                    { label: "Pending/Other", value: trainers.filter(t => t.role !== "trainer" && t.role !== "admin").length, icon: Activity, color: "orange" },
                    { label: "System Admins", value: trainers.filter(t => t.role === "admin").length, icon: ShieldCheck, color: "purple" },
                ].map((stat, i) => (
                    <Card key={i} className="border-border/50 bg-card/40 backdrop-blur-md shadow-sm">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className={cn(
                                "p-2 rounded-xl",
                                stat.color === "blue" ? "bg-blue-500/10 text-blue-500" :
                                    stat.color === "green" ? "bg-green-500/10 text-green-500" :
                                        stat.color === "orange" ? "bg-orange-500/10 text-orange-500" :
                                            "bg-purple-500/10 text-purple-500"
                            )}>
                                <stat.icon className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                                <p className="text-xl font-black">{stat.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* List Control */}
            <Card className="border-border/50 bg-card/60 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl shadow-primary/5">
                <CardHeader className="border-b border-border/50 p-6 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-1 bg-secondary/30 p-1 rounded-xl">
                            {["all", "trainer", "suspended", "banned"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={cn(
                                        "px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                                        activeTab === tab ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {tab === "trainer" ? "Active" : tab}
                                </button>
                            ))}
                        </div>
                        <div className="w-full md:w-72 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input
                                placeholder="Search by name or email..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-10 pl-10 pr-4 bg-background/50 border border-border/50 rounded-xl text-xs focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            />
                        </div>
                    </div>
                </CardHeader>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border/50 bg-muted/20">
                                <th className="py-3 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Trainer Profile</th>
                                <th className="py-3 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Specialty</th>
                                <th className="py-3 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Status</th>
                                <th className="py-3 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Registered</th>
                                <th className="py-3 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground text-right">System Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/10">
                            <AnimatePresence mode="popLayout">
                                {filteredTrainers.map((trainer, index) => (
                                    <motion.tr
                                        key={trainer._id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-primary/5 transition-colors group"
                                    >
                                        <td className="py-3 px-6">
                                            <div className="flex items-center gap-4">
                                                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-black shadow-lg shadow-primary/5">
                                                    {trainer.profilePicture ? (
                                                        <img src={trainer.profilePicture} alt="" className="h-full w-full object-cover rounded-xl" />
                                                    ) : (
                                                        trainer.name?.charAt(0)
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm leading-none group-hover:text-primary transition-colors">{trainer.name}</p>
                                                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-1.5 font-medium">
                                                        <Mail className="h-3 w-3" /> {trainer.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-6">
                                            <span className="text-[10px] font-black tracking-widest uppercase text-primary/80 bg-primary/5 px-3 py-1 rounded-lg border border-primary/10">
                                                {trainer.specialization || "General Fitness"}
                                            </span>
                                        </td>
                                        <td className="py-3 px-6">
                                            <div className={cn(
                                                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border shadow-sm",
                                                trainer.role === "trainer" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" :
                                                    trainer.role === "suspended" ? "bg-orange-500/10 text-orange-600 border-orange-500/20" :
                                                        "bg-red-500/10 text-red-600 border-red-500/20"
                                            )}>
                                                <div className={cn("w-1.5 h-1.5 rounded-full",
                                                    trainer.role === "trainer" ? "bg-emerald-500 animate-pulse" :
                                                        trainer.role === "suspended" ? "bg-orange-500" : "bg-red-500"
                                                )} />
                                                {trainer.role === "trainer" ? "Active" : trainer.role}
                                            </div>
                                        </td>
                                        <td className="py-3 px-6">
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase whitespace-nowrap italic">
                                                {new Date(trainer.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </span>
                                        </td>
                                        <td className="py-3 px-6 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2 bg-card hover:bg-blue-500/10 hover:text-blue-500 border border-border/50 rounded-lg transition-all shadow-sm" title="View Profile">
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                </button>
                                                {trainer.role === "suspended" ? (
                                                    <button 
                                                        disabled={isUpdating}
                                                        onClick={() => handleStatusChange(trainer._id, "trainer")}
                                                        className="p-2 bg-card hover:bg-emerald-500/10 hover:text-emerald-500 border border-border/50 rounded-lg transition-all shadow-sm" 
                                                        title="Activate"
                                                    >
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                    </button>
                                                ) : (
                                                    <button 
                                                        disabled={isUpdating}
                                                        onClick={() => handleStatusChange(trainer._id, "suspended")}
                                                        className="p-2 bg-card hover:bg-orange-500/10 hover:text-orange-500 border border-border/50 rounded-lg transition-all shadow-sm" 
                                                        title="Suspend"
                                                    >
                                                        <UserMinus className="w-3.5 h-3.5" />
                                                    </button>
                                                )}
                                                <button className="p-2 bg-card hover:bg-red-500/10 hover:text-red-500 border border-border/50 rounded-lg transition-all shadow-sm" title="Ban">
                                                    <Ban className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="px-6 py-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 bg-muted/5">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        Showing Page {pagination.page} of {pagination.pages} (Total {pagination.total})
                    </p>
                    <div className="flex items-center gap-1.5">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            className="h-8 w-8 flex items-center justify-center rounded-lg border border-border/50 hover:bg-muted disabled:opacity-30 transition-all shadow-sm"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <div className="flex gap-1">
                            {[...Array(pagination.pages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setPage(i + 1)}
                                    className={cn(
                                        "h-8 w-8 flex items-center justify-center rounded-lg text-[10px] font-black transition-all",
                                        page === i + 1 ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "hover:bg-muted text-muted-foreground"
                                    )}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <button
                            disabled={page === pagination.pages}
                            onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                            className="h-8 w-8 flex items-center justify-center rounded-lg border border-border/50 hover:bg-muted disabled:opacity-30 transition-all shadow-sm"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default TrainerManagementPage;

