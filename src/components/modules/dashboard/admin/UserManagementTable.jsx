"use client";

import React, { useState } from "react";
import { useAllUsers, useUpdateUserRole } from "@/hooks/useAdmin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Loader2, ShieldAlert, User, ShieldCheck, Mail, Calendar, MoreVertical, Edit2, Ban, Trash2 } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { customToast } from "@/components/ui/customToast";

export const UserManagementTable = () => {
    const [page, setPage] = useState(1);
    const limit = 10;
    const { data: userData, isLoading, isPlaceholderData } = useAllUsers(page, limit);
    const updateRoleMutation = useUpdateUserRole();

    const handleRoleChange = (userId, currentRole) => {
        const roles = ["user", "trainer", "admin"];
        const nextRole = roles[(roles.indexOf(currentRole) + 1) % roles.length];
        
        updateRoleMutation.mutate({ userId, role: nextRole });
    };

    if (isLoading) {
        return (
            <div className="h-64 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    const { users, pagination } = userData || { users: [], pagination: {} };

    return (
        <div className="space-y-6">
            <Card className="border-border/50 bg-card/30 backdrop-blur-md rounded-[2.5rem] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border/50">
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">User</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status / Role</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Joined At</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {users.map((user) => (
                                <tr key={user._id} className="group hover:bg-muted/30 transition-colors">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="relative w-10 h-10 rounded-2xl overflow-hidden border border-border/50">
                                                <Image 
                                                    src={user.profilePicture || "/assets/placeholder-avatar.png"} 
                                                    alt={user.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black tracking-tight">{user.name}</p>
                                                <p className="text-[10px] font-medium text-muted-foreground lowercase">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex flex-col gap-1">
                                            <span className={cn(
                                                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter w-fit",
                                                user.role === "admin" ? "bg-red-500/10 text-red-500" :
                                                user.role === "trainer" ? "bg-emerald-500/10 text-emerald-500" :
                                                "bg-blue-500/10 text-blue-500"
                                            )}>
                                                {user.role === "admin" ? <ShieldAlert className="w-3 h-3" /> :
                                                 user.role === "trainer" ? <ShieldCheck className="w-3 h-3" /> :
                                                 <User className="w-3 h-3" />}
                                                {user.role}
                                            </span>
                                            <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                                                <div className="w-1 h-1 rounded-full bg-green-500" /> Active
                                            </span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Calendar className="w-3.5 h-3.5" />
                                            <span className="text-xs font-bold">{new Date(user.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button 
                                                variant="ghost" 
                                                size="sm" 
                                                className="h-8 w-8 p-0 rounded-lg hover:bg-primary/10 hover:text-primary"
                                                onClick={() => handleRoleChange(user._id, user.role)}
                                                disabled={updateRoleMutation.isPending}
                                            >
                                                {updateRoleMutation.isPending && updateRoleMutation.variables?.userId === user._id ? (
                                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                ) : (
                                                    <Edit2 className="w-3.5 h-3.5" />
                                                )}
                                            </Button>
                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-lg hover:bg-red-500/10 hover:text-red-500">
                                                <Ban className="w-3.5 h-3.5" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-6 border-t border-border/50 flex items-center justify-between">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        Page {pagination.page} of {pagination.pages}
                    </p>
                    <div className="flex gap-2">
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="rounded-xl font-bold px-4"
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1}
                        >
                            Previous
                        </Button>
                        <Button 
                            variant="primary" 
                            size="sm" 
                            className="rounded-xl font-bold px-4"
                            onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                            disabled={page === pagination.pages || isPlaceholderData}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
    );
};
