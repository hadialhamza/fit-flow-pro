"use client";

import React from "react";
import ChatSystem from "@/components/modules/trainer/ChatSystem";
import { MessageSquare, ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";

export default function ChatPage() {
  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-700 slide-in-from-bottom-4">
      {/* Header */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-primary/10 via-background to-blue-500/10 border border-primary/20 p-8 md:p-12">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3 fill-current" />
              Secure Communication
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground leading-[0.9]">
              Coach <span className="text-primary">Connect</span>
            </h1>
            <p className="text-muted-foreground text-sm md:text-base font-medium">
              Coordinate workouts, discuss nutrition, and stay motivated. Your direct line for faster results.
            </p>
          </div>
          
          <div className="hidden lg:flex items-center gap-4">
               <div className="p-4 rounded-3xl bg-background/50 border border-border/50 backdrop-blur-md text-center">
                    <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Response Time</p>
                    <p className="text-lg font-black text-primary flex items-center gap-2">
                         <Zap size={16} fill="currentColor" /> Real-time
                    </p>
               </div>
          </div>
        </div>
        
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-primary/5 to-transparent pointer-events-none" />
      </div>

      {/* Chat Interface */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <ChatSystem />
      </motion.div>
    </div>
  );
}
