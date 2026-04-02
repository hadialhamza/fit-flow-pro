"use client";

import Image from "next/image";
import Link from "next/link";
import { 
    Users, 
    Calendar, 
    Award, 
    Activity, 
    Loader2, 
    MessageSquare, 
    Star, 
    ArrowRight, 
    UserPlus, 
    ShieldCheck, 
    Mail, 
    Smartphone, 
    MapPin, 
    Zap,
    Clock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser, useTrainers } from "@/hooks/useAuth";
import { useTrainerOverview } from "@/hooks/useTrainer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";

export default function TrainerDashboardPage() {
    const { data: user } = useUser();
    const { data: trainers, isLoading: isTrainersLoading } = useTrainers();

    // --- TRAINER VIEW ---
    if (user?.role === "trainer") {
        return <TrainerView />;
    }

    // --- USER VIEW ---
    if (isTrainersLoading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <p className="text-muted-foreground font-medium">Connecting to your coach...</p>
            </div>
        );
    }

    const myTrainer = Array.isArray(trainers) ? trainers.find(t => t._id === user?.trainerId) : null;

    return (
        <div className="space-y-8 pb-12">
            <DashboardHeader
                icon={UserCheck}
                category="Performance & Coaching"
                title={
                    <>
                        My <span className="text-primary italic">Coach</span>
                    </>
                }
                description="Your dedicated fitness expert. Work together to crush your goals and unlock your full potential."
                rightContent={
                    myTrainer && (
                        <Link href="/dashboard/trainer/chat" className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest shadow-sm hover:opacity-90 transition-opacity flex items-center gap-2">
                            <MessageSquare className="w-4 h-4" /> Open Chat
                        </Link>
                    )
                }
            />

            {myTrainer ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Coach Profile Card */}
                    <Card className="lg:col-span-2 border-border/50 bg-card rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
                        <div className="w-full md:w-2/5 relative min-h-[400px]">
                            <Image 
                                src={myTrainer.profilePicture || "https://images.unsplash.com/photo-1544005313-94ddf0286df2"} 
                                alt={myTrainer.name}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent md:bg-linear-to-r" />
                            
                            <div className="absolute bottom-6 left-6 right-6 md:hidden">
                                <h2 className="text-3xl font-black text-foreground tracking-tight">{myTrainer.name}</h2>
                                <p className="text-primary font-bold flex items-center gap-2">
                                    <Award className="w-4 h-4" /> {myTrainer.specialization}
                                </p>
                            </div>
                        </div>

                        <CardContent className="flex-1 p-8 md:p-10 space-y-8 bg-card">
                            <div className="hidden md:block space-y-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-primary text-[10px] font-black uppercase tracking-widest">
                                    <ShieldCheck className="w-3 h-3" /> Certified Elite Coach
                                </div>
                                <h2 className="text-4xl font-black text-foreground tracking-tight">{myTrainer.name}</h2>
                                <p className="text-primary font-bold flex items-center gap-2">
                                    <Award className="w-5 h-5" /> {myTrainer.specialization}
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-lg font-bold tracking-tight flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-primary" /> About Coach
                                </h3>
                                <p className="text-muted-foreground leading-relaxed font-medium text-sm italic">
                                    &quot;{myTrainer.bio || "Dedicated to helping you reach your peak performance through personalized training and nutrition."}&quot;
                                </p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="p-4 rounded-2xl bg-secondary border border-border text-center space-y-1">
                                    <Star className="w-4 h-4 text-yellow-500 mx-auto" />
                                    <p className="text-[10px] font-black text-muted-foreground uppercase">Rating</p>
                                    <p className="text-lg font-black">{myTrainer.rating || "4.9"}</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-secondary border border-border text-center space-y-1">
                                    <Users className="w-4 h-4 text-blue-500 mx-auto" />
                                    <p className="text-[10px] font-black text-muted-foreground uppercase">Clients</p>
                                    <p className="text-lg font-black">{myTrainer.clientsCount || "12"}+</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-secondary border border-border text-center space-y-1">
                                    <Zap className="w-4 h-4 text-orange-500 mx-auto" />
                                    <p className="text-[10px] font-black text-muted-foreground uppercase">Impact</p>
                                    <p className="text-lg font-black">Elite</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-secondary border border-border text-center space-y-1">
                                    <ShieldCheck className="w-4 h-4 text-emerald-500 mx-auto" />
                                    <p className="text-[10px] font-black text-muted-foreground uppercase">Verified</p>
                                    <p className="text-lg font-black">Yes</p>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-border flex flex-wrap gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center border border-border">
                                        <Mail className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-tighter text-muted-foreground">Email</p>
                                        <p className="text-xs font-bold truncate max-w-[150px]">{myTrainer.email || "coach@fitflow.pro"}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center border border-border">
                                        <MapPin className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-tighter text-muted-foreground">Location</p>
                                        <p className="text-xs font-bold truncate">New York, USA</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Sidebar: Schedule */}
                    <div className="space-y-8">
                        <Card className="p-8 border-border/50 bg-card rounded-3xl shadow-sm h-full flex flex-col">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-black tracking-tight flex items-center gap-3 font-heading">
                                    <Calendar className="w-6 h-6 text-primary" />
                                    Schedule
                                </h3>
                            </div>
                            
                            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-secondary rounded-2xl border border-dashed border-border">
                                <div className="w-16 h-16 rounded-2xl bg-background flex items-center justify-center mb-4 border border-border">
                                    <Clock className="w-8 h-8 text-primary" />
                                </div>
                                <p className="text-sm font-bold text-foreground mb-1">No Active Sessions</p>
                                <p className="text-xs text-muted-foreground font-medium max-w-[200px]">
                                    Book a 1-on-1 session to discuss your progress.
                                </p>
                                <Button className="mt-6 w-full rounded-xl py-6 font-black uppercase text-[10px] tracking-widest bg-primary text-primary-foreground">
                                    Request Session
                                </Button>
                            </div>

                            <div className="mt-8 pt-8 border-t border-border space-y-4">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Coach Availability</h4>
                                <div className="grid grid-cols-7 gap-1">
                                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                        <div key={i} className={cn(
                                            "h-10 rounded-lg flex items-center justify-center text-[10px] font-black",
                                            i < 5 ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" : "bg-secondary text-muted-foreground border border-border"
                                        )}>
                                            {day}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            ) : (
                <div className="relative overflow-hidden rounded-[3rem] bg-secondary border border-border p-12 md:p-20 text-center flex flex-col items-center">
                    <div className="w-full max-w-lg mb-12">
                        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl border border-border">
                             <Image 
                                src="/artifacts/no_coach_assigned_illustration_1775119241628.png" 
                                alt="No Coach Illustration"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 relative z-10 text-foreground">
                        Elevate Your <span className="text-primary italic">Game</span>
                    </h2>
                    <p className="text-muted-foreground text-lg font-medium max-w-xl mb-12 leading-relaxed relative z-10">
                        Average trainers talk. Elite coaches transform. Find your perfect match and get a personalized path to your best self.
                    </p>

                    <Link href="/dashboard/trainer/find" className="group relative z-10 px-12 py-5 rounded-2xl bg-primary text-primary-foreground font-black text-sm uppercase tracking-[0.2em] shadow-lg hover:opacity-90 transition-all flex items-center gap-4">
                        Discover Expert Coaches 
                        <div className="bg-primary-foreground/20 p-1.5 rounded-lg">
                            <ArrowRight className="w-4 h-4" />
                        </div>
                    </Link>
                </div>
            )}
        </div>
    );
}

// Sub-component for Trainer View
function TrainerView() {
    const { data: user } = useUser();
    const { data: overviewData, isLoading: isTrainerLoading } = useTrainerOverview();

    if (isTrainerLoading) {
        return (
            <div className="h-[60vh] flex items-center justify-center">
                <div className="w-10 h-10 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            </div>
        );
    }

    const overview = overviewData || {};
    const stats = overview.stats || {};
    const upcomingSessions = overview.upcomingSessions || [];
    const recentActivities = overview.recentActivities || [];

    const trainerStats = [
        { title: "Active Clients", value: stats.totalClients || 0, description: "Managing currently", icon: Users, trend: "Stable", color: "text-blue-500", bg: "bg-blue-500/10" },
        { title: "Upcoming", value: stats.upcomingSessions || 0, description: "Next 7 days", icon: Calendar, trend: "Busy", color: "text-emerald-500", bg: "bg-emerald-500/10" },
        { title: "Total Impact", value: stats.totalSessions || 0, description: "Sessions completed", icon: Award, trend: "Growth", color: "text-purple-500", bg: "bg-purple-500/10" },
        { title: "Recent Activity", value: recentActivities.length || 0, description: "Last 24 hours", icon: Activity, trend: "Active", color: "text-orange-500", bg: "bg-orange-500/10" }
    ];

    return (
        <div className="space-y-8 pb-12">
            <DashboardHeader
                icon={Zap}
                category="Command Center"
                title={<>Coach <span className="text-primary">{user?.name?.split(" ")[0]}</span></>}
                description="Monitor client progress, manage schedules, and optimize training programs from one central hub."
                rightContent={
                    <Link href="/dashboard/trainer/chat" className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs uppercase tracking-widest shadow-sm hover:opacity-90 transition-all flex items-center gap-2">
                        <MessageSquare className="w-4 h-4" /> Message Center
                    </Link>
                }
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {trainerStats.map((stat, index) => (
                    <Card key={index} className="border-border/50 bg-card rounded-2xl overflow-hidden shadow-sm p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className={cn("p-2.5 rounded-xl", stat.bg, stat.color)}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <div className="px-2 py-0.5 rounded-full bg-secondary text-[9px] font-black uppercase text-muted-foreground border border-border/50">
                                {stat.trend}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{stat.title}</p>
                            <h3 className="text-3xl font-black tracking-tighter">{stat.value}</h3>
                            <p className="text-[10px] font-bold text-muted-foreground">{stat.description}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upcoming */}
                <Card className="lg:col-span-2 p-8 border-border bg-card rounded-3xl shadow-sm">
                    <h3 className="text-xl font-black mb-6 tracking-tight flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" /> Upcoming Sessions
                    </h3>
                    <div className="space-y-4">
                        {upcomingSessions.length > 0 ? (
                            upcomingSessions.map((session) => (
                                <div key={session._id} className="flex items-center justify-between p-4 rounded-2xl bg-secondary border border-border">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-background flex flex-col items-center justify-center text-primary border border-border">
                                            <span className="text-[9px] font-black uppercase">{new Date(session.sessionDate).toLocaleString('default', { month: 'short' })}</span>
                                            <span className="text-lg font-black leading-none">{new Date(session.sessionDate).getDate()}</span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">{session.clientName || 'Private Client'}</p>
                                            <p className="text-[10px] font-medium text-muted-foreground uppercase">{session.type} • {session.duration}m</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-black text-foreground">{new Date(session.sessionDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        <div className="mt-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase">Confirmed</div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12 text-muted-foreground bg-secondary rounded-2xl border border-dashed border-border">
                                <p className="text-sm font-medium">No sessions scheduled for this week.</p>
                            </div>
                        )}
                    </div>
                </Card>

                {/* Activity */}
                <Card className="p-8 border-border bg-card rounded-3xl shadow-sm">
                    <h3 className="text-xl font-black mb-6 tracking-tight flex items-center gap-3">
                        <Activity className="w-5 h-5 text-primary" /> Client Pulse
                    </h3>
                    <div className="space-y-5">
                        {recentActivities.length > 0 ? (
                            recentActivities.slice(0, 6).map((activity) => (
                                <div key={activity._id} className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-border shrink-0">
                                        <span className="text-xs font-black">{activity.clientName?.[0]}</span>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-bold truncate leading-tight">{activity.clientName}</p>
                                        <p className="text-[10px] text-primary font-black uppercase tracking-widest truncate">{activity.exerciseName}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold">{activity.duration}m</p>
                                        <p className="text-[9px] text-muted-foreground font-bold">{activity.calories} kcal</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-muted-foreground">
                                <p className="text-xs font-medium">No recent client activity.</p>
                            </div>
                        )}
                    </div>
                    <Link href="/dashboard/trainer/clients" className="mt-8 w-full inline-flex items-center justify-center py-3 rounded-xl bg-secondary hover:bg-muted text-foreground font-bold text-[10px] uppercase tracking-widest transition-colors border border-border">
                        All Clients <ArrowRight className="w-3 h-3 ml-2" />
                    </Link>
                </Card>
            </div>
        </div>
    );
}

// Layout helper for icons
const UserCheck = (props) => (
    <svg 
        {...props}
        xmlns="http://www.w3.org/2000/svg" 
        width="24" height="24" 
        viewBox="0 0 24 24" fill="none" 
        stroke="currentColor" strokeWidth="2" 
        strokeLinecap="round" strokeLinejoin="round"
    >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
    </svg>
);
