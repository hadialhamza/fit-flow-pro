"use client";

import React, { useState, useEffect } from "react";
import { useUser, useUpdateProfile, useFullProfile } from "@/hooks/useAuth";
import { customToast } from "@/components/ui/customToast";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import InputGroup from "@/components/ui/InputGroup";
import {
    User, Mail, FileText, Camera, Save, Loader2,
    Activity, History, Settings, Award, Flame,
    TrendingUp, Calendar, Clock, ChevronRight,
    Trophy, Heart, Zap, Dumbbell, Share2, MessageSquare, ThumbsUp, Users
} from "lucide-react";
import { useCommunity } from "@/hooks/useCommunity";
import StoryCard from "@/components/modules/community/StoryCard";
import ProtectedRoute from "@/components/modules/auth/ProtectedRoute";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "@/components/ui/Loader";

export default function ProfilePage() {
    const { data: user, isLoading: isUserLoading } = useUser();
    const { data: fullProfile, isLoading: isFullLoading } = useFullProfile();
    const { mutateAsync: updateProfile, isPending } = useUpdateProfile();
    const { useUserStories } = useCommunity();
    const { data: userStories, isLoading: isStoriesLoading } = useUserStories(user?._id);

    const [activeTab, setActiveTab] = useState("social");
    const [formData, setFormData] = useState({
        name: "",
        bio: "",
        profilePicture: "",
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                bio: user.bio || "",
                profilePicture: user.profilePicture || "",
            });
        }
    }, [user]);

    if (isUserLoading || isFullLoading) return <Loader fullScreen />;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(formData);
            customToast.success("Profile Synchronized", "Your neural profile has been updated.");
        } catch (error) {
            customToast.error("Sync Failed", error.message || "Failed to update profile.");
        }
    };

    const tabs = [
        { id: "personal", label: "Identity", icon: User },
        { id: "activity", label: "Stats", icon: Activity },
        { id: "history", label: "Logs", icon: History },
        { id: "social", label: "Social", icon: Share2 },
    ];

    const stats = fullProfile?.stats || {};
    const gamification = stats.gamification || {};

    return (
        <ProtectedRoute>
            <Container className="pt-32 pb-20 max-w-6xl">
                <div className="relative mb-12">
                    <div className="absolute -left-4 top-0 w-1 h-12 bg-primary rounded-full" />
                    <h1 className="text-4xl font-black tracking-tight text-foreground uppercase italic tracking-tighter">Command Center</h1>
                    <p className="text-muted-foreground text-[10px] font-black uppercase tracking-[0.4em] mt-2 opacity-50">
                        Operational Data & Biometric Management
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Sidebar: Bio-Card & Navigation */}
                    <div className="lg:col-span-4 space-y-8">
                        <Card className="relative overflow-hidden border-border/40 bg-card/40 backdrop-blur-xl shadow-2xl group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 opacity-50" />
                            <CardContent className="pt-12 pb-8 text-center relative z-10">
                                <div className="relative inline-block mb-6">
                                    <div className="w-36 h-36 rounded-3xl overflow-hidden border-4 border-card bg-muted shadow-2xl rotate-2 group-hover:rotate-0 transition-transform duration-500">
                                        {formData.profilePicture ? (
                                            <img
                                                src={formData.profilePicture}
                                                alt={user?.name}
                                                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5 text-primary text-5xl font-black italic">
                                                {user?.name?.charAt(0)}
                                            </div>
                                        )}
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 h-10 w-10 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-xl border-4 border-card">
                                        <Award className="w-5 h-5" />
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black tracking-tight italic">{user?.name}</h3>
                                <p className="text-[10px] font-black text-muted-foreground mt-1 opacity-50 uppercase tracking-widest">{user?.email}</p>

                                <div className="mt-8 grid grid-cols-2 gap-3 px-4">
                                    <div className="bg-primary/10 border border-primary/20 rounded-2xl p-3 text-center">
                                        <p className="text-[8px] font-black uppercase text-primary/70 mb-1">Level</p>
                                        <p className="text-xl font-black text-primary italic">{gamification.level || 1}</p>
                                    </div>
                                    <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-3 text-center">
                                        <p className="text-[8px] font-black uppercase text-orange-500/70 mb-1">Streak</p>
                                        <p className="text-xl font-black text-orange-500 italic">{gamification.streak || 0}</p>
                                    </div>
                                </div>
                                <div className="mt-4 px-4">
                                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary transition-all duration-1000"
                                            style={{ width: `${100 - (gamification.pointsToNextLevel || 0)}%` }}
                                        />
                                    </div>
                                    <p className="text-[8px] font-black uppercase text-muted-foreground mt-2 text-right opacity-50">
                                        {gamification.pointsToNextLevel} Points to Level {(gamification.level || 1) + 1}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Visual Experience Navigation */}
                        <div className="space-y-3">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={cn(
                                        "w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group",
                                        activeTab === tab.id
                                            ? "bg-primary text-primary-foreground border-primary shadow-xl shadow-primary/20 scale-105"
                                            : "bg-card/40 border-border/40 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-foreground"
                                    )}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "p-2 rounded-xl transition-colors",
                                            activeTab === tab.id ? "bg-white/20" : "bg-muted group-hover:bg-primary/20"
                                        )}>
                                            <tab.icon className="w-5 h-5" />
                                        </div>
                                        <span className="font-black text-sm uppercase tracking-widest">{tab.label}</span>
                                    </div>
                                    <ChevronRight className={cn(
                                        "w-4 h-4 transition-transform",
                                        activeTab === tab.id ? "rotate-90" : "opacity-0 group-hover:opacity-100"
                                    )} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                            {activeTab === "personal" && (
                                <motion.div
                                    key="personal"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <Card className="border-border/40 bg-card/30 backdrop-blur-sm overflow-hidden">
                                        <CardHeader className="bg-muted/30 pb-6 border-b border-border/40 relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                                <Settings className="w-24 h-24 rotate-12" />
                                            </div>
                                            <CardTitle className="text-xl font-black uppercase tracking-widest italic">Biometric Identity</CardTitle>
                                        </CardHeader>
                                        <CardContent className="pt-8">
                                            <form onSubmit={handleSubmit} className="space-y-8">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    <InputGroup
                                                        label="Identity Label"
                                                        name="name"
                                                        placeholder="Name"
                                                        icon={User}
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        required
                                                    />
                                                    <InputGroup
                                                        label="Neural Access Link"
                                                        icon={Mail}
                                                        value={user?.email || ""}
                                                        disabled
                                                    />
                                                </div>

                                                <div className="space-y-3">
                                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-70">Personal Directive (Bio)</label>
                                                    <div className="relative group">
                                                        <FileText className="absolute left-4 top-4 h-5 w-5 text-primary/40 group-focus-within:text-primary transition-colors" />
                                                        <textarea
                                                            name="bio"
                                                            value={formData.bio}
                                                            onChange={handleChange}
                                                            placeholder="Establishing operative objectives..."
                                                            rows={4}
                                                            className="w-full pl-12 pr-6 py-4 bg-background/50 border border-border/60 rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all resize-none text-sm leading-relaxed"
                                                        />
                                                    </div>
                                                </div>

                                                <InputGroup
                                                    label="Avatar Source URL"
                                                    name="profilePicture"
                                                    placeholder="https://..."
                                                    icon={Camera}
                                                    value={formData.profilePicture}
                                                    onChange={handleChange}
                                                />

                                                <div className="flex justify-end pt-8 border-t border-border/40 mt-8">
                                                    <Button
                                                        type="submit"
                                                        disabled={isPending}
                                                        className="h-14 px-10 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
                                                    >
                                                        {isPending ? (
                                                            <Loader2 className="w-5 h-5 animate-spin" />
                                                        ) : (
                                                            <div className="flex items-center gap-3">
                                                                <Save className="w-5 h-5" />
                                                                <span>Update Core</span>
                                                            </div>
                                                        )}
                                                    </Button>
                                                </div>
                                            </form>
                                        </CardContent>
                                    </Card>

                                    {/* Physical Metrics Grid */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                        {[
                                            { label: "Age", value: user?.age, sub: "Years", color: "text-blue-500" },
                                            { label: "Height", value: user?.height, sub: "CM", color: "text-purple-500" },
                                            { label: "Weight", value: user?.weight, sub: "KG", color: "text-emerald-500" },
                                            { label: "BMI", value: user?.calculatedMetrics?.bmi, sub: "Index", color: "text-primary" },
                                        ].map((item, i) => (
                                            <Card key={i} className="bg-card/40 border-border/40 text-center py-6 hover:translate-y-[-5px] transition-all duration-300 group">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-2">{item.label}</p>
                                                <p className={cn("text-3xl font-black italic tracking-tighter", item.color)}>
                                                    {item.value || "--"}
                                                </p>
                                                <p className="text-[8px] font-bold text-muted-foreground uppercase mt-1 opacity-50 group-hover:opacity-100 transition-opacity">{item.sub}</p>
                                            </Card>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "activity" && (
                                <motion.div
                                    key="activity"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-8"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <Card className="bg-card/40 border-border/40 p-8 flex flex-col items-center justify-center text-center group hover:bg-primary/5 transition-colors">
                                            <div className="p-4 rounded-3xl bg-primary/10 mb-4 group-hover:scale-110 transition-transform">
                                                <Trophy className="w-8 h-8 text-primary" />
                                            </div>
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Total Sessions</h4>
                                            <p className="text-4xl font-black italic tracking-tighter text-foreground mt-2">{stats.totalWorkouts || 0}</p>
                                        </Card>

                                        <Card className="bg-card/40 border-border/40 p-8 flex flex-col items-center justify-center text-center group hover:bg-orange-500/5 transition-colors">
                                            <div className="p-4 rounded-3xl bg-orange-500/10 mb-4 group-hover:scale-110 transition-transform">
                                                <Flame className="w-8 h-8 text-orange-500" />
                                            </div>
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Energy Expenditure</h4>
                                            <p className="text-4xl font-black italic tracking-tighter text-foreground mt-2">{Math.round(stats.totalCaloriesBurnedLast10 || 0)}</p>
                                            <span className="text-[8px] uppercase font-bold text-muted-foreground mt-1 opacity-50">KCAL (LATEST 10)</span>
                                        </Card>

                                        <Card className="bg-card/40 border-border/40 p-8 flex flex-col items-center justify-center text-center group hover:bg-blue-500/5 transition-colors">
                                            <div className="p-4 rounded-3xl bg-blue-500/10 mb-4 group-hover:scale-110 transition-transform">
                                                <Zap className="w-8 h-8 text-blue-500" />
                                            </div>
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Operational Target</h4>
                                            <p className="text-4xl font-black italic tracking-tighter text-foreground mt-2">{user?.fitnessGoal?.adjustedDailyCalories || "--"}</p>
                                            <span className="text-[8px] uppercase font-bold text-muted-foreground mt-1 opacity-50">DAILY KCAL GOAL</span>
                                        </Card>
                                    </div>

                                    {/* Lifestyle & Badges Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <Card className="border-border/40 bg-card/40 p-8">
                                            <h3 className="text-sm font-black uppercase italic tracking-widest mb-8 flex items-center gap-3">
                                                <Award className="w-5 h-5 text-primary" /> Achievement Matrix
                                            </h3>
                                            <div className="grid grid-cols-3 gap-4">
                                                {gamification.badges?.length > 0 ? (
                                                    gamification.badges.map((badge, i) => (
                                                        <div key={i} className="flex flex-col items-center gap-2 group">
                                                            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-xl shadow-primary/5">
                                                                <Award className="w-8 h-8" />
                                                            </div>
                                                            <span className="text-[8px] font-black uppercase text-center leading-tight opacity-70">{badge.name}</span>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="col-span-3 py-10 text-center opacity-30">
                                                        <Trophy className="w-12 h-12 mx-auto mb-4" />
                                                        <p className="text-[10px] font-black uppercase tracking-widest">No Medals Collected</p>
                                                    </div>
                                                )}
                                            </div>
                                        </Card>

                                        <Card className="border-border/40 bg-card/40 p-8">
                                            <h3 className="text-sm font-black uppercase italic tracking-widest mb-8 flex items-center gap-3">
                                                <Heart className="w-5 h-5 text-rose-500" /> Biometric Logs
                                            </h3>
                                            <div className="space-y-4">
                                                {stats.recentLifestyle?.length > 0 ? (
                                                    stats.recentLifestyle.map((log, i) => (
                                                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border/20">
                                                            <div>
                                                                <p className="text-[10px] font-black uppercase text-muted-foreground">{new Date(log.date).toLocaleDateString()}</p>
                                                                <div className="flex gap-3 mt-1">
                                                                    <span className="text-xs font-bold flex items-center gap-1"><Zap className="w-3 h-3 text-blue-400" /> {log.waterIntake}L</span>
                                                                    <span className="text-xs font-bold flex items-center gap-1"><History className="w-3 h-3 text-purple-400" /> {log.sleep?.hours}H</span>
                                                                </div>
                                                            </div>
                                                            <span className="text-[8px] font-black uppercase px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-500">
                                                                {log.sleep?.quality || "NORMAL"}
                                                            </span>
                                                        </div>
                                                    ))
                                                ) : (
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-center py-10 opacity-30">Waiting for Lifestyle Sync</p>
                                                )}
                                            </div>
                                        </Card>
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "history" && (
                                <motion.div
                                    key="history"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-10"
                                >
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between px-2">
                                            <h3 className="text-sm font-black uppercase italic tracking-widest flex items-center gap-3">
                                                <Dumbbell className="w-5 h-5 text-primary" /> Kinetic Operations
                                            </h3>
                                            <div className="bg-primary/10 border border-primary/20 rounded-lg px-3 py-1 flex items-center gap-2">
                                                <span className="text-[10px] font-black text-primary">{stats.totalWorkouts || 0}</span>
                                                <span className="text-[8px] font-black uppercase text-primary/70">Total</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            {stats.recentWorkouts?.length > 0 ? (
                                                stats.recentWorkouts.map((workout, idx) => (
                                                    <Card key={workout._id} className="bg-card/40 border-border/40 hover:bg-primary/5 transition-all p-5 group flex items-center gap-6">
                                                        <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center font-black text-primary border border-border/40 group-hover:scale-110 transition-transform italic">
                                                            {idx + 1}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="font-black text-sm uppercase truncate italic">{workout.exerciseName}</h4>
                                                            <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase opacity-70 mt-1">
                                                                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(workout.workoutDate).toLocaleDateString()}</div>
                                                                <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {workout.duration} MIN</div>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-2xl font-black italic text-primary leading-none">{workout.calories}</p>
                                                            <p className="text-[8px] font-black uppercase text-muted-foreground opacity-50 mt-1">B-Units</p>
                                                        </div>
                                                    </Card>
                                                ))
                                            ) : (
                                                <div className="text-center py-16 bg-muted/20 rounded-3xl border border-dashed border-border/60">
                                                    <Dumbbell className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
                                                    <p className="text-muted-foreground font-black text-[10px] uppercase tracking-widest opacity-30">No Operational History Found</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between px-2">
                                            <h3 className="text-sm font-black uppercase italic tracking-widest flex items-center gap-3">
                                                <Zap className="w-5 h-5 text-emerald-500" /> Nutritional Logs
                                            </h3>
                                            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-1 flex items-center gap-2">
                                                <span className="text-[10px] font-black text-emerald-500">{stats.recentNutrition?.length || 0}</span>
                                                <span className="text-[8px] font-black uppercase text-emerald-500/70">Entries</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            {stats.recentNutrition?.length > 0 ? (
                                                stats.recentNutrition.map((log, idx) => (
                                                    <Card key={log._id || idx} className="bg-card/40 border-border/40 hover:bg-emerald-500/5 transition-all p-5 group flex items-center gap-6">
                                                        <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center font-black text-emerald-500 border border-border/40 group-hover:scale-110 transition-transform italic">
                                                            {idx + 1}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="font-black text-sm uppercase truncate italic">{log.isVirtual ? "Estimated Intake" : "Daily Intake"}</h4>
                                                            <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase opacity-70 mt-1">
                                                                <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {log.date}</div>
                                                                <div className="flex items-center gap-1"><Zap className="w-3 h-3" /> {log.meals?.length || 0} ITEMS</div>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <p className="text-2xl font-black italic text-emerald-500 leading-none">{Math.round(log.totalCalories)}</p>
                                                            <p className="text-[8px] font-black uppercase text-muted-foreground opacity-50 mt-1">N-Units</p>
                                                        </div>
                                                    </Card>
                                                ))
                                            ) : (
                                                <div className="text-center py-16 bg-muted/20 rounded-3xl border border-dashed border-border/60">
                                                    <Zap className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
                                                    <p className="text-muted-foreground font-black text-[10px] uppercase tracking-widest opacity-30">No Nutritional Records Detected</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            {activeTab === "social" && (
                                <motion.div
                                    key="social"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="flex items-center justify-between px-2">
                                        <h3 className="text-sm font-black uppercase italic tracking-widest flex items-center gap-3">
                                            <Share2 className="w-5 h-5 text-primary" /> Transmission Feed
                                        </h3>
                                        <div className="bg-primary/10 border border-primary/20 rounded-lg px-3 py-1 flex items-center gap-2">
                                            <span className="text-[10px] font-black text-primary">{stats.totalStories || 0}</span>
                                            <span className="text-[8px] font-black uppercase text-primary/70">Your Posts</span>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        {isStoriesLoading ? (
                                            <div className="space-y-6">
                                                {[1, 2].map((i) => (
                                                    <div key={i} className="h-64 rounded-3xl bg-card/20 animate-pulse border border-border/20" />
                                                ))}
                                            </div>
                                        ) : (userStories?.length > 0 || stats.globalStories?.length > 0) ? (
                                            <>
                                                {/* Fallback to Global if User has no stories */}
                                                {(userStories?.length === 0 && stats.globalStories?.length > 0) && (
                                                    <div className="flex items-center gap-4 px-4 py-3 rounded-2xl bg-primary/5 border border-primary/20 mb-6">
                                                        <Users className="w-5 h-5 text-primary" />
                                                        <div>
                                                            <p className="text-[10px] font-black uppercase text-primary">Discovery Mode Active</p>
                                                            <p className="text-[8px] font-bold text-muted-foreground uppercase opacity-70">Showing collective community transmissions as fallback</p>
                                                        </div>
                                                    </div>
                                                )}

                                                {(userStories?.length > 0 ? userStories : (stats.globalStories || [])).map((post, idx) => (
                                                    <StoryCard key={post._id} story={post} index={idx} />
                                                ))}
                                            </>
                                        ) : (
                                            <div className="text-center py-24 bg-muted/20 rounded-3xl border border-dashed border-border/60">
                                                <Share2 className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
                                                <p className="text-muted-foreground font-black text-[10px] uppercase tracking-widest opacity-30">No Network Transmissions Found</p>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </Container>
        </ProtectedRoute>
    );
}
