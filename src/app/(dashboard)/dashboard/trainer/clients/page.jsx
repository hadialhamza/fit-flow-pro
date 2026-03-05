"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Users, Search, Filter, MessageSquare, ExternalLink } from "lucide-react";
import Container from "@/components/ui/Container";

const clients = [
    { id: 1, name: "Alex Johnson", goal: "Weight Loss", progress: 65, status: "Active" },
    { id: 2, name: "Sarah Miller", goal: "Muscle Gain", progress: 40, status: "Active" },
    { id: 3, name: "Mike Ross", goal: "Endurance", progress: 85, status: "Pending Review" },
    { id: 4, name: "Emma Wilson", goal: "Flexibility", progress: 20, status: "Active" },
];

export default function ClientsPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Client Management</h1>
                    <p className="text-muted-foreground text-sm mt-1">Track and manage your client's fitness journeys.</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search clients..."
                            className="pl-10 pr-4 py-2 bg-secondary/50 border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64"
                        />
                    </div>
                    <button className="p-2 bg-secondary/50 border border-border/50 rounded-xl hover:bg-secondary transition-colors">
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clients.map((client) => (
                    <Card key={client.id} className="hover:border-primary/30 transition-all duration-300 group overflow-hidden border-border/50 bg-card/50 backdrop-blur-xl">
                        <CardHeader className="flex flex-row items-center gap-4 pb-2">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                {client.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <CardTitle className="text-lg font-bold">{client.name}</CardTitle>
                                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">{client.goal}</p>
                            </div>
                            <div className={cn(
                                "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border",
                                client.status === "Active" ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                            )}>
                                {client.status}
                            </div>
                        </CardHeader>
                        <CardContent className="pt-4 space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                                    <span className="text-muted-foreground">Overall Progress</span>
                                    <span className="text-primary">{client.progress}%</span>
                                </div>
                                <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary transition-all duration-1000"
                                        style={{ width: `${client.progress}%` }}
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform">
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    View Stats
                                </button>
                                <button className="p-2.5 rounded-xl bg-secondary hover:bg-muted text-muted-foreground hover:text-foreground transition-all">
                                    <MessageSquare className="w-4 h-4" />
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

// Helper import for cn if needed, though card handles it
import { cn } from "@/lib/utils";
