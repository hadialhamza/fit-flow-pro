"use client";

import React from "react";
import { useAdminStats } from "@/hooks/useAdmin";
import { AdminStatsGrid } from "@/components/modules/dashboard/admin/AdminStatsGrid";
import { UserManagementTable } from "@/components/modules/dashboard/admin/UserManagementTable";
import { ShieldAlert, Plus, Users, LayoutDashboard, Settings, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminDashboardPage() {
    const { data: statsData, isLoading: isStatsLoading } = useAdminStats();

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tight text-foreground leading-tight">
                        Admin <span className="text-red-500 text-5xl italic">Console</span>
                    </h1>
                    <p className="text-muted-foreground font-medium mt-1">
                        Manage users, monitor platform health, and oversee the FitFlow Pro ecosystem.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Button variant="outline" className="rounded-2xl font-black uppercase text-[10px] tracking-widest gap-2">
                        <Download className="w-4 h-4" /> Export Data
                    </Button>
                    <Button variant="primary" className="rounded-2xl font-black uppercase text-[10px] tracking-widest gap-2">
                        <Plus className="w-4 h-4" /> Add Trainer
                    </Button>
                </div>
            </div>

            {/* Quick Stats */}
            <AdminStatsGrid stats={statsData} isLoading={isStatsLoading} />

            {/* Section Tabs / Title */}
            <div className="flex items-center gap-3 mt-12 mb-6">
                <div className="bg-red-500/10 p-2 rounded-xl">
                    <ShieldAlert className="w-5 h-5 text-red-500" />
                </div>
                <h2 className="text-2xl font-black tracking-tight">Active User Management</h2>
            </div>

            {/* User Table */}
            <UserManagementTable />

            {/* Platform Settings Hint */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                <div className="bg-primary/5 border border-primary/10 rounded-[2.5rem] p-8 flex items-center gap-6">
                    <div className="bg-primary/10 p-4 rounded-3xl">
                        <Settings className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-black tracking-tight">Platform Settings</h3>
                        <p className="text-sm text-muted-foreground font-medium mt-1">Configure global parameters and feature toggles.</p>
                        <Button variant="link" className="p-0 h-auto text-primary font-black uppercase text-[10px] tracking-widest mt-2">Manage Settings &rarr;</Button>
                    </div>
                </div>
                <div className="bg-secondary/5 border border-border/50 rounded-[2.5rem] p-8 flex items-center gap-6">
                    <div className="bg-secondary/10 p-4 rounded-3xl">
                        <LayoutDashboard className="w-8 h-8 text-secondary-foreground" />
                    </div>
                    <div>
                        <h3 className="text-xl font-black tracking-tight">Content Moderation</h3>
                        <p className="text-sm text-muted-foreground font-medium mt-1">Review community posts, reports, and flags.</p>
                        <Button variant="link" className="p-0 h-auto text-secondary-foreground font-black uppercase text-[10px] tracking-widest mt-2">Open Queue &rarr;</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
