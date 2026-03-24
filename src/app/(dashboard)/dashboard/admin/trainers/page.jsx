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
    TrendingUp
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const TrainerManagementPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("all");

    // Mock data for trainers
    const trainers = [
        { id: 1, name: "Marcus Thorne", email: "marcus@fitflow.pro", specialty: "Bodybuilding", status: "active", internalRate: "9.8/10", activeClients: 24, joined: "2025-01-15" },
        { id: 2, name: "Sarah Jenkins", email: "sarah@fitflow.pro", specialty: "Yoga & Mindfulness", status: "pending", internalRate: "N/A", activeClients: 0, joined: "2025-03-01" },
        { id: 3, name: "David Chen", email: "david@fitflow.pro", specialty: "HIIT & Cardio", status: "active", internalRate: "9.2/10", activeClients: 15, joined: "2025-02-10" },
        { id: 4, name: "Elena Rodriguez", email: "elena@fitflow.pro", specialty: "Nutrition & Health", status: "suspended", internalRate: "8.5/10", activeClients: 8, joined: "2024-11-20" },
    ];

    const filteredTrainers = trainers.filter(trainer =>
        (activeTab === "all" || trainer.status === activeTab) &&
        (trainer.name.toLowerCase().includes(searchQuery.toLowerCase()) || trainer.email.toLowerCase().includes(searchQuery.toLowerCase()))
    );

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

            {/* Filters and Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Trainers", value: trainers.length, icon: Users, color: "blue" },
                    { label: "Active Coaches", value: trainers.filter(t => t.status === "active").length, icon: CheckCircle2, color: "green" },
                    { label: "Pending Review", value: trainers.filter(t => t.status === "pending").length, icon: Activity, color: "orange" },
                    { label: "Client Capacity", value: "85%", icon: TrendingUp, color: "purple" },
                ].map((stat, i) => (
                    <Card key={i} className="border-border/50 bg-card/40 backdrop-blur-md">
                        <CardContent className="p-4 flex items-center gap-4">
                            <div className={cn(
                                "p-2 rounded-lg",
                                stat.color === "blue" ? "bg-blue-500/10 text-blue-500" :
                                    stat.color === "green" ? "bg-green-500/10 text-green-500" :
                                        stat.color === "orange" ? "bg-orange-500/10 text-orange-500" :
                                            "bg-purple-500/10 text-purple-500"
                            )}>
                                <stat.icon className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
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
                        <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl">
                            {["all", "active", "pending", "suspended"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={cn(
                                        "px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                                        activeTab === tab ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className="w-full md:w-72">
                            <InputGroup
                                placeholder="Search by name or email..."
                                icon={Search}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-10"
                            />
                        </div>
                    </div>
                </CardHeader>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border/50 bg-secondary/20">
                                <th className="py-2 px-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Trainer</th>
                                <th className="py-2 px-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Specialty</th>
                                <th className="py-2 px-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Status</th>
                                <th className="py-2 px-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Clients</th>
                                <th className="py-2 px-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Internal Rating</th>
                                <th className="py-2 px-4 text-xs font-black uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            <AnimatePresence>
                                {filteredTrainers.map((trainer) => (
                                    <motion.tr
                                        key={trainer.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="hover:bg-primary/5 transition-colors group"
                                    >
                                        <td className="py-2 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black">
                                                    {trainer.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm leading-none">{trainer.name}</p>
                                                    <p className="text-xs text-muted-foreground mt-1">{trainer.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-2 px-4">
                                            <span className="text-xs font-bold text-muted-foreground bg-secondary/50 px-2.5 py-1 rounded-full">{trainer.specialty}</span>
                                        </td>
                                        <td className="py-2 px-4">
                                            <div className={cn(
                                                "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border",
                                                trainer.status === "active" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                                                    trainer.status === "pending" ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                                                        "bg-red-500/10 text-red-500 border-red-500/20"
                                            )}>
                                                <div className={cn("w-1 h-1 rounded-full",
                                                    trainer.status === "active" ? "bg-green-500" :
                                                        trainer.status === "pending" ? "bg-orange-500" : "bg-red-500"
                                                )} />
                                                {trainer.status}
                                            </div>
                                        </td>
                                        <td className="py-2 px-4">
                                            <div className="flex items-center gap-1">
                                                <Users className="w-3.5 h-3.5 text-muted-foreground" />
                                                <span className="text-sm font-bold">{trainer.activeClients}</span>
                                            </div>
                                        </td>
                                        <td className="py-2 px-4 font-mono text-xs font-bold text-primary">
                                            {trainer.internalRate}
                                        </td>
                                        <td className="py-2 px-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2 hover:bg-primary hover:text-white rounded-lg transition-all text-muted-foreground" title="View Profile">
                                                    <ExternalLink className="w-4 h-4" />
                                                </button>
                                                {trainer.status === "pending" ? (
                                                    <button className="p-2 hover:bg-green-500 hover:text-white rounded-lg transition-all text-green-500" title="Approve">
                                                        <CheckCircle2 className="w-4 h-4" />
                                                    </button>
                                                ) : (
                                                    <button className="p-2 hover:bg-red-500 hover:text-white rounded-lg transition-all text-red-500" title="Suspend">
                                                        <UserMinus className="w-4 h-4" />
                                                    </button>
                                                )}
                                                <button className="p-2 hover:bg-primary/10 rounded-lg transition-all">
                                                    <MoreVertical className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default TrainerManagementPage;
