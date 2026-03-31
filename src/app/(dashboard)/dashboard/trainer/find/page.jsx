"use client";

import React from "react";
import { useTrainers, useJoinTrainer, useUser } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Star, Users, Award, ShieldCheck, Loader2, Search, ArrowRight, UserPlus } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";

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
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <p className="text-muted-foreground font-medium animate-pulse">Finding best coaches for you...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-primary/10 via-background to-blue-500/10 border border-primary/20 p-8 md:p-12">
                <div className="relative z-10 max-w-2xl space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest">
                        <Star className="w-3 h-3 fill-current" />
                        Expert Coaching
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground leading-[0.9]">
                        Find Your <span className="text-primary">Perfect Coach</span>
                    </h1>
                    <p className="text-muted-foreground text-sm md:text-base font-medium">
                        Every transformation starts with a plan. Choose a world-class trainer to guide you through your fitness journey.
                    </p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-primary/5 to-transparent pointer-events-none" />
            </div>

            {/* Trainer Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {trainers?.map((trainer, index) => (
                    <motion.div
                        key={trainer._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Card className="group h-full flex flex-col overflow-hidden border-border/50 bg-card/50 backdrop-blur-xl hover:border-primary/40 transition-all duration-500 rounded-4xl hover:shadow-2xl hover:shadow-primary/5">
                            <div className="relative h-48 overflow-hidden">
                                <Image 
                                    src={trainer.profilePicture || "/assets/placeholder-avatar.png"} 
                                    alt={trainer.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-60" />
                                <div className="absolute bottom-4 left-4 flex gap-2">
                                    <div className="flex items-center gap-1 px-2 py-1 bg-white/20 backdrop-blur-md rounded-lg text-white text-[10px] font-bold">
                                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                        {trainer.rating || "4.5"}
                                    </div>
                                    <div className="flex items-center gap-1 px-2 py-1 bg-white/20 backdrop-blur-md rounded-lg text-white text-[10px] font-bold">
                                        <Users className="w-3 h-3" />
                                        {trainer.clientsCount || "0"} Clients
                                    </div>
                                </div>
                            </div>

                            <CardContent className="p-6 flex-1 flex flex-col pt-4">
                                <div className="space-y-1 mb-4">
                                    <h3 className="text-xl font-black tracking-tight">{trainer.name}</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                        <Award className="w-3 h-3" />
                                        {trainer.specialization || "General Fitness"}
                                    </p>
                                </div>

                                <p className="text-muted-foreground text-xs leading-relaxed mb-6 font-medium line-clamp-3">
                                    {trainer.bio || "No bio available."}
                                </p>

                                <div className="mt-auto space-y-4">
                                    <div className="flex items-center gap-4 py-3 border-y border-border/50">
                                        <div className="flex-1 space-y-1">
                                            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter">Availability</p>
                                            <p className="text-xs font-bold text-green-500 flex items-center gap-1">
                                                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                                Spot Available
                                            </p>
                                        </div>
                                        <div className="flex-1 space-y-1 text-right">
                                            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter">Plan Starts at</p>
                                            <p className="text-xs font-bold">$49/mo</p>
                                        </div>
                                    </div>

                                    <Button 
                                        onClick={() => handleJoin(trainer._id)}
                                        disabled={joinMutation.isPending || user?.trainerId === trainer._id}
                                        className={cn(
                                            "w-full rounded-xl py-6 font-black uppercase tracking-widest text-xs shadow-lg transition-all",
                                            user?.trainerId === trainer._id ? "bg-green-500 hover:bg-green-600" : "shadow-primary/20"
                                        )}
                                    >
                                        {joinMutation.isPending ? (
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        ) : user?.trainerId === trainer._id ? (
                                            <>Joined ✓</>
                                        ) : (
                                            <>Start Transformation <UserPlus className="w-4 h-4 ml-2" /></>
                                        )}
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {!trainers?.length && !isLoading && (
                <div className="text-center py-20 bg-secondary/20 rounded-[3rem] border-2 border-dashed border-border/50">
                    <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Search className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-2xl font-black mb-2">No Trainers Found</h3>
                    <p className="text-muted-foreground max-w-md mx-auto font-medium">
                        We couldn&apos;t find any trainers matching your criteria. Check back later or adjust your filters.
                    </p>
                </div>
            )}
        </div>
    );
}

