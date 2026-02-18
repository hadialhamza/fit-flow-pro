"use client";

import React from "react";
import { motion } from "motion/react";
import { Brain, Activity, Target, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";

const frameworkSteps = [
    {
        id: 1,
        title: "Assess",
        description: "We analyze your biometrics, goals, and lifestyle to create a complete fitness profile.",
        icon: Activity,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
    },
    {
        id: 2,
        title: "Plan",
        description: "Our AI generates a custom workout and nutrition plan tailored to your unique data.",
        icon: Brain,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20",
    },
    {
        id: 3,
        title: "Execute",
        description: "Follow your plan with real-time guidance, ensuring perfect form and intensity.",
        icon: Zap,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/20",
    },
    {
        id: 4,
        title: "Optimize",
        description: "We track your progress and automatically adjust your plan for continuous improvement.",
        icon: Target,
        color: "text-green-500",
        bg: "bg-green-500/10",
        border: "border-green-500/20",
    },
];

const SmartSystemFramework = () => {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:3rem_3rem] pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
                <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-[20%] right-[10%] w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
            </div>

            <Container className="relative z-10">
                <SectionTitle
                    tag="Our Methodology"
                    title="The Smart System Framework"
                    subtitle="A science-backed, four-step process designed to guarantee results by adapting to your body's needs in real-time."
                    align="center"
                    className="mb-16"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">

                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-transparent via-border to-transparent z-0" />

                    {frameworkSteps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative group"
                        >
                            {/* Card */}
                            <div
                                className={cn(
                                    "relative z-10 flex flex-col items-center text-center h-full p-6 pt-10 rounded-2xl border transition-all duration-300 bg-card hover:shadow-lg hover:-translate-y-1",
                                    step.border
                                )}
                            >
                                {/* Number Badge */}
                                <div className="absolute -top-4 w-8 h-8 rounded-full bg-background border flex items-center justify-center font-bold text-sm text-foreground shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                                    {step.id}
                                </div>

                                {/* Icon */}
                                <div className={cn("mb-6 p-4 rounded-xl transition-all duration-300", step.bg, "group-hover:scale-110")}>
                                    <step.icon className={cn("w-8 h-8", step.color)} />
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default SmartSystemFramework;
