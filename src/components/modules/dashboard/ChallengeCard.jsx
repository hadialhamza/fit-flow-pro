"use client";

import React from "react";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Users, Clock, CheckCircle2, ChevronRight, Zap } from "lucide-react";

const getChallengeImage = (type, title = "") => {
  const t = (type || title || "").toLowerCase();
  if (t.includes("workout") || t.includes("strength") || t.includes("gym") || t.includes("pushup") || t.includes("squat")) return "/images/challenges/strength.png";
  if (t.includes("cardio") || t.includes("run") || t.includes("walk") || t.includes("step") || t.includes("cycle")) return "/images/challenges/cardio.png";
  if (t.includes("water") || t.includes("hydrat") || t.includes("drink")) return "/images/challenges/hydration.png";
  if (t.includes("meal") || t.includes("food") || t.includes("diet") || t.includes("nutrition")) return "/images/challenges/nutrition.png";
  return "/images/challenges/strength.png";
};

export default function ChallengeCard({ challenge, participation, onJoin, isJoining }) {
  const isJoined = !!participation;
  const isCompleted = participation?.status === "Completed";
  
  // Calculate progress percentage
  const threshold = challenge.criteria?.threshold || 1;
  const currentProgress = participation?.progress || 0;
  const progressPercent = Math.min(100, (currentProgress / threshold) * 100);

  const bgImage = getChallengeImage(challenge.criteria?.type, challenge.title);

  return (
    <Card 
      padding="none"
      animate={false}
      className={`relative group h-full overflow-hidden bg-background/50 border-white/10 dark:border-white/5 shadow-sm transition-shadow duration-300 ${
        isCompleted ? "ring-2 ring-green-500/50" : isJoined ? "ring-2 ring-primary/50" : ""
      }`}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt={challenge.title}
          fill
          className="object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-transparent z-1" />
      </div>

      <div className="relative z-10 p-5 h-full flex flex-col">
        <CardHeader className="pb-2 mb-0">
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2.5 rounded-xl shadow-md transition-colors duration-300 ${
              isCompleted 
                ? "bg-green-600 text-white border border-green-500/20" 
                : "bg-primary text-primary-foreground border border-primary/20"
            }`}>
              {isCompleted ? <CheckCircle2 size={20} /> : <Zap size={20} />}
            </div>
            {isJoined && (
              <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border shadow-sm ${
                isCompleted 
                  ? "bg-green-600 text-white border-green-500/30" 
                  : "bg-primary text-primary-foreground border-primary/30"
              }`}>
                {isCompleted ? "Completed" : "Active"}
              </div>
            )}
          </div>
          <CardTitle className="text-xl font-black uppercase tracking-tighter leading-tight drop-shadow-md">
            {challenge.title}
          </CardTitle>
          <p className="text-xs text-muted-foreground/90 font-medium line-clamp-2 mt-2 min-h-8">
            {challenge.description || "Rise to the occasion and crush your fitness goals with this challenge!"}
          </p>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col justify-between pt-4">
          {/* Top part: Stats */}
          <div className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-wider mb-6">
            <div className="flex items-center gap-2 text-foreground/80">
              <div className="w-7 h-7 rounded-full bg-background/50 flex items-center justify-center border border-white/10">
                <Users size={14} className="text-primary" />
              </div>
              <div>
                <p className="text-foreground leading-none">{challenge.participants || 0}</p>
                <p className="text-[9px] text-muted-foreground mt-0.5">Joined</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-foreground/80">
              <div className="w-7 h-7 rounded-full bg-background/50 flex items-center justify-center border border-white/10">
                <Clock size={14} className="text-primary" />
              </div>
              <div>
                <p className="text-foreground leading-none">
                  {challenge.deadline ? new Date(challenge.deadline).toLocaleDateString() : "No Limit"}
                </p>
                <p className="text-[9px] text-muted-foreground mt-0.5">Ends</p>
              </div>
            </div>
          </div>

          {/* Bottom part: Progress or Action (Sticky to bottom) */}
          <div className="mt-auto space-y-3">
            {isJoined ? (
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-1">
                      Progress Journey
                    </span>
                    <span className="text-xs font-bold text-foreground">
                      {currentProgress} / {threshold} Units
                    </span>
                  </div>
                  <span className={`text-lg font-black drop-shadow-sm ${isCompleted ? 'text-green-400' : 'text-primary'}`}>
                    {progressPercent.toFixed(0)}%
                  </span>
                </div>
                <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(var(--primary),0.5)] ${
                      isCompleted ? 'bg-green-500 shadow-green-500/40' : 'bg-primary shadow-primary/40'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className={`py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-center border ${
                  isCompleted 
                    ? "bg-green-500/10 text-green-400 border-green-500/20" 
                    : "bg-primary/10 text-primary border-primary/20"
                }`}>
                  {isCompleted ? "Challenge Conquered!" : "Keep Pushing Harder!"}
                </div>
              </div>
            ) : (
              <Button 
                variant="primary"
                size="md"
                onClick={() => onJoin(challenge._id || challenge.id)} 
                isLoading={isJoining}
                icon={<ChevronRight size={16} />}
                className="w-full"
              >
                {isJoining ? "Joining..." : "Join Challenge"}
              </Button>
            )}
          </div>
        </CardContent>
      </div>
    </Card>
  );
}


