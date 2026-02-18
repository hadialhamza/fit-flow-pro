"use client";

import React from "react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/Card";
import { Award, Trophy, Star, CheckCircle, Flame, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function Gamify() {
  return (
    <Container>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <SectionTitle
          tag="Gamification"
          title="Stay Motivated with Gamification"
          subtitle="Earn rewards, build streaks, and level up as you progress."
          align="center"
        />

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Achievement Badges */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-muted/50 backdrop-blur-xl border border-border p-8 shadow-xl flex flex-col items-center justify-center hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
              <Award className="w-10 h-10 mb-6 mx-auto text-primary" />
              <h3 className="text-xl font-bold text-foreground mb-3 text-center">
                Achievement Badges
              </h3>
              <p className="text-muted-foreground text-center mb-6">
                Unlock special badges for milestones and consistent performance
              </p>
              <div className="grid grid-cols-3 gap-2">
                <motion.div
                  className="bg-muted/50 rounded-lg p-2 border border-yellow-500/30"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Trophy className="w-6 h-6 text-yellow-400 mx-auto" />
                </motion.div>
                <motion.div
                  className="bg-muted/50 rounded-lg p-2 border border-blue-500/30"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                >
                  <Star className="w-6 h-6 text-blue-400 mx-auto" />
                </motion.div>
                <motion.div
                  className="bg-muted/50 rounded-lg p-2 border border-emerald-500/30"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <CheckCircle className="w-6 h-6 text-emerald-400 mx-auto" />
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Streak Counter */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-muted/50 backdrop-blur-xl border border-border p-8 shadow-xl flex flex-col items-center justify-center hover:shadow-lg hover:shadow-accent/20 transition-all duration-300">
              <Flame className="w-10 h-10 mb-6 mx-auto text-accent" />
              <h3 className="text-xl font-bold text-foreground mb-3 text-center">
                Streak Counter
              </h3>
              <p className="text-muted-foreground text-center mb-6">
                Build momentum with daily workout streaks
              </p>
              <div className="text-center">
                <motion.p
                  className="text-6xl font-bold bg-linear-to-r from-orange-400 to-accent bg-clip-text text-transparent mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  21
                </motion.p>
                <p className="text-muted-foreground">consecutive days</p>
              </div>
            </Card>
          </motion.div>

          {/* Level Progress */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="bg-muted/50 backdrop-blur-xl border border-border p-8 shadow-xl flex flex-col items-center justify-center hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
              <Zap className="w-10 h-10 mb-6 mx-auto text-purple-500" />
              <h3 className="text-xl font-bold text-foreground mb-3 text-center">
                Level Progress
              </h3>
              <p className="text-muted-foreground text-center mb-6">
                Advance through levels as you complete workouts
              </p>
              <div className="space-y-2 w-full">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Level 8</span>
                  <span className="text-purple-400">2,400 / 3,000 XP</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <motion.div
                    className="bg-linear-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: "80%" }}
                    transition={{ duration: 1.5, delay: 0.3 }}
                    viewport={{ once: true, amount: 0.3 }}
                  ></motion.div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </Container>
  );
}
