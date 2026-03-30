"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Trophy, Users, Clock, CheckCircle2, ChevronRight, Zap } from "lucide-react";

export default function ChallengeCard({ challenge, participation, onJoin, isJoining }) {
  const isJoined = !!participation;
  const isCompleted = participation?.status === "Completed";
  
  // Calculate progress percentage
  const threshold = challenge.criteria?.threshold || 1;
  const currentProgress = participation?.progress || 0;
  const progressPercent = Math.min(100, (currentProgress / threshold) * 100);

  return (
    <Card className={`relative overflow-hidden transition-all duration-500 group ${
      isCompleted 
        ? "border-green-500/30 bg-green-500/5" 
        : isJoined 
          ? "border-primary/30 bg-primary/5" 
          : "border-border/50 bg-card/40 backdrop-blur-xl hover:border-primary/40 shadow-md hover:shadow-primary/5"
    }`}>
      {/* Background Decorative Element */}
      <div className={`absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-500 ${
        isCompleted ? "text-green-500" : "text-primary"
      }`}>
        <Trophy size={120} />
      </div>

      <CardHeader className="pb-2 relative z-10">
        <div className="flex justify-between items-start">
          <div className={`p-2 rounded-xl mb-2 ${
            isCompleted ? "bg-green-500/20 text-green-500" : "bg-primary/20 text-primary"
          }`}>
            {isCompleted ? <CheckCircle2 size={18} /> : <Zap size={18} />}
          </div>
          {isJoined && !isCompleted && (
             <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
               Active
             </span>
          )}
          {isCompleted && (
             <span className="text-[10px] font-bold uppercase tracking-wider text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
               Completed
             </span>
          )}
        </div>
        <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors leading-tight">
          {challenge.title}
        </CardTitle>
        <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1 min-h-[2.5rem]">
          {challenge.description || "Take on this challenge and prove your consistency!"}
        </p>
      </CardHeader>

      <CardContent className="space-y-4 pt-2 relative z-10">
        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 text-[11px]">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users size={14} className="text-primary/70" />
            <span className="font-semibold text-foreground">{challenge.participants || 0}</span>
            <span>Joined</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock size={14} className="text-primary/70" />
            <span className="font-semibold text-foreground">
              {challenge.deadline ? new Date(challenge.deadline).toLocaleDateString() : "Ends soon"}
            </span>
          </div>
        </div>

        {/* Progress Section */}
        {isJoined && (
          <div className="space-y-2 pt-1">
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                Progress: {currentProgress} / {threshold}
              </span>
              <span className="text-xs font-black text-primary italic">
                {progressPercent.toFixed(0)}%
              </span>
            </div>
            <div className="h-2 w-full bg-secondary/50 rounded-full overflow-hidden">
               <div 
                 className={`h-full rounded-full transition-all duration-1000 ${isCompleted ? 'bg-green-500' : 'bg-primary'}`}
                 style={{ width: `${progressPercent}%` }}
               />
            </div>
          </div>
        )}

        {/* Action Button */}
        {!isJoined ? (
          <Button 
            onClick={() => onJoin(challenge._id || challenge.id)} 
            disabled={isJoining}
            className="w-full mt-2 h-9 rounded-xl font-bold text-[10px] uppercase tracking-widest gap-2 bg-linear-to-r from-primary to-secondary hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            {isJoining ? "Joining..." : "Join Challenge"}
            <ChevronRight size={14} />
          </Button>
        ) : (
          <div className={`text-center py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest ${
            isCompleted ? "text-green-500 bg-green-500/5" : "text-primary italic bg-primary/5 border border-primary/10"
          }`}>
            {isCompleted ? "Goal Achieved!" : "Keep pushing!"}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
