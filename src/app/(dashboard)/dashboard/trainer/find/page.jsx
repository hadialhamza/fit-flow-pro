"use client";

import React from "react";
import { useTrainers, useJoinTrainer, useUser } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { 
    Star, 
    Users, 
    Award, 
    ShieldCheck, 
    Loader2, 
    Search, 
    ArrowRight, 
    UserPlus,
    Zap,
    Trophy,
    CheckCircle2
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";
import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";

export default function FindTrainerPage() {
    const router = useRouter();
    const { data: trainers, isLoading } = useTrainers();
    const { data: user } = useUser();
    const joinMutation = useJoinTrainer();

    const handleJoin = (trainerId) => {
        if (user?.trainerId === trainerId) {
            toast.info("You are already part of this trainer's program!");
            return;
        }

        joinMutation.mutate(trainerId, {
            onSuccess: () => {
                toast.success("Congratulations! You've joined the trainer's program.");
                router.push("/dashboard/trainer");
            },
            onError: (error) => {
                toast.error(error?.response?.data?.message || "Failed to join trainer program.");
            }
        });
    };

    if (isLoading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <p className="text-muted-foreground font-medium italic">Scanning for world-class coaches...</p>
            </div>
        );
    }

    return (
        <div className="space-y-12 pb-12">
            {/* Header */}
            <DashboardHeader
                icon={Search}
                category="Elite Network"
                title={
                    <>
                        Find Your <span className="text-primary italic">Perfect Coach</span>
                    </>
                }
                description="Your transformation deserves the best. Choose from our hand-picked experts to accelerate your results."
                rightContent={
                    <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-secondary overflow-hidden shadow-sm">
                                <Image 
                                    src={`https://i.pravatar.cc/100?u=${i + 10}`} 
                                    alt="User avatar" 
                                    width={40} 
                                    height={40} 
                                    className="object-cover"
                                />
                            </div>
                        ))}
                        <div className="w-10 h-10 rounded-full border-2 border-background bg-primary text-[8px] font-black flex items-center justify-center text-primary-foreground shadow-sm">
                            50+
                        </div>
                    </div>
                }
            />

            {/* Trainer Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {trainers?.map((trainer) => (
                    <div key={trainer._id}>
                        <Card className="group h-full flex flex-col overflow-hidden border-border bg-card rounded-[2.5rem] shadow-sm hover:border-primary/40 transition-all duration-300">
                            {/* Card Image Section */}
                            <div className="relative h-64 overflow-hidden">
                                <Image 
                                    src={trainer.profilePicture || "https://images.unsplash.com/photo-1544005313-94ddf0286df2"} 
                                    alt={trainer.name}
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-80" />
                                
                                <div className="absolute top-4 left-4">
                                    <div className="flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-xl shadow-sm">
                                        <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                                        <span className="text-xs font-black">{trainer.rating || "4.9"}</span>
                                    </div>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="flex flex-wrap gap-2">
                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-primary text-primary-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                                            <ShieldCheck className="w-3 h-3" /> Certified
                                        </div>
                                        <div className="flex items-center gap-1.5 px-3 py-1 bg-secondary border border-border text-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                                            <Users className="w-3 h-3" /> {trainer.clientsCount || "0"} Clients
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card Content Section */}
                            <CardContent className="p-8 flex-1 flex flex-col pt-6 bg-card">
                                <div className="space-y-1.5 mb-6">
                                    <h3 className="text-2xl font-black tracking-tight">{trainer.name}</h3>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                                        <Trophy className="w-3.5 h-3.5" />
                                        {trainer.specialization || "Fitness Specialist"}
                                    </p>
                                </div>

                                <p className="text-muted-foreground text-sm leading-relaxed mb-8 font-medium line-clamp-3 italic">
                                    &quot;{trainer.bio || "Dedicated coach focused on holistic health and high-performance training."}&quot;
                                </p>

                                <div className="mt-auto space-y-6">
                                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-border">
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Status</p>
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                                                <div className="w-2 h-2 rounded-full bg-emerald-600" />
                                                Taking Clients
                                            </div>
                                        </div>
                                        <div className="space-y-1 text-right">
                                            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Pricing</p>
                                            <p className="text-sm font-black text-foreground">$49 <span className="text-[10px] font-medium text-muted-foreground italic">/mo</span></p>
                                        </div>
                                    </div>

                                    <Button 
                                        onClick={() => handleJoin(trainer._id)}
                                        disabled={joinMutation.isPending || user?.trainerId === trainer._id}
                                        className={cn(
                                            "w-full rounded-2xl py-7 font-black uppercase tracking-widest text-[11px] h-auto group",
                                            user?.trainerId === trainer._id ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-primary text-primary-foreground"
                                        )}
                                    >
                                        {joinMutation.isPending ? (
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                        ) : user?.trainerId === trainer._id ? (
                                            <span className="flex items-center gap-2">Joined My Program <CheckCircle2 className="w-5 h-5" /></span>
                                        ) : (
                                            <span className="flex items-center gap-3">
                                                Choose Coach
                                                <ArrowRight className="w-4 h-4" />
                                            </span>
                                        )}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {!trainers?.length && !isLoading && (
                <div className="text-center py-24 bg-secondary rounded-[3rem] border-2 border-dashed border-border flex flex-col items-center">
                    <div className="w-24 h-24 bg-background rounded-full flex items-center justify-center mb-8 border border-border">
                        <Search className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-3xl font-black mb-4">No Coaches Available</h3>
                    <p className="text-muted-foreground max-w-md mx-auto font-medium leading-relaxed">
                        Our elite network is currently at capacity or matching your preferences. We add new world-class talent every week.
                    </p>
                </div>
            )}
        </div>
    );
}

