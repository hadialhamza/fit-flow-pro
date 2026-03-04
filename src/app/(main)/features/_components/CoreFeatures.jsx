import {
    Activity,
    BarChart3,
    Utensils,
    Droplet,
    BookOpen,
    Target,
    Trophy,
    HeartPulse,
    UserCog,
    FileText,
} from "lucide-react";
import Feature from "./Feature";
import React from 'react'

export default function CoreFeatures() {
    const features = [
        {
            title: "Daily Workout & Activity Tracking",
            description:
                "Log every rep, set, and session with precision. Track cardio, strength, flexibility, and custom activities in real-time with our intelligent logging system.",
            icon: Activity,
            color: "from-cyan-500/50 to-cyan-600/80",
            itemColor: "text-cyan-600",
            imagePosition: "right",
            stats: [
                { label: "Exercise Types", value: "200+" },
                { label: "Quick Log Time", value: "< 30s" },
                { label: "Custom Fields", value: "Unlimited" },
            ],
            features: [
                "Exercise name autocomplete",
                "Sets, reps, weight  tracking",
                "Duration & intensity levels",
                "Session history & repeats",
            ],
        },
        {
            title: "Interactive Analytics Dashboard",
            description:
                "Transform your data into actionable insights. View trends, patterns, and performance metrics across weeks, months, and years with beautiful visualizations.",
            icon: BarChart3,
            color: "from-emerald-500/50 to-emerald-600/80",
            itemColor: "text-emerald-600",
            imagePosition: "left",
            stats: [
                { label: "Data Points", value: "50K+" },
                { label: "Chart Types", value: "12" },
                { label: "Exports", value: "PDF, CSV" },
            ],
            features: [
                "Trend analysis",
                "Weekly-monthly comparisons",
                "Intensity heatmaps",
                "Performance graphs",
            ],
        },
        {
            title: "Nutrition & Meal Planner",
            description:
                "Plan your meals with precision. Track macros, calories, and nutrients to fuel your workouts and recovery with smart nutrition intelligence.",
            icon: Utensils,
            color: "from-orange-500/50 to-orange-600/80",
            itemColor: "text-orange-600",
            imagePosition: "right",
            stats: [
                { label: "Food Database", value: "100K+" },
                { label: "Macro Tracking", value: "Real-time" },
                { label: "Meal Templates", value: "500+" },
            ],
            features: [
                "Calorie & macro calculator",
                "Custom recipes",
                "Meal scheduling",
                "Barcode scanner",
            ],
        },
        {
            title: "Hydration & Lifestyle Tracker",
            description:
                "Stay optimally hydrated and track sleep, stress, and recovery metrics. Monitor the lifestyle factors that impact your performance.",
            icon: Droplet,
            color: "from-blue-500/50 to-blue-600/80",
            itemColor: "text-blue-600",
            imagePosition: "left",
            stats: [
                { label: "Daily Goal", value: "3.0L" },
                { label: "Reminders", value: "Smart" },
                { label: "Integration", value: "Wearables" },
            ],
            features: [
                "Quick water logging",
                "Sleep quality tracking",
                "Stress level monitoring",
                "Recovery scores",
            ],
        },
        {
            title: "Visual Exercise Library",
            description:
                "Access a comprehensive database of exercises with detailed instructions, form tips, and video demonstrations to ensure proper technique.",
            icon: BookOpen,
            color: "from-purple-500/50 to-purple-600/80",
            itemColor: "text-purple-600",
            imagePosition: "right",
            stats: [
                { label: "Exercises", value: "800+" },
                { label: "Video Guides", value: "HD Quality" },
                { label: "Categories", value: "25+" },
            ],
            features: [
                "Muscle group filtering",
                "Equipment-based search",
                "Difficulty levels",
                "Alternative exercises",
            ],
        },
        {
            title: "Smart Goal System",
            description:
                "Set SMART goals with deadline tracking, milestone markers, and progress visualization. Stay accountable with intelligent reminders.",
            icon: Target,
            color: "from-lime-500/50 to-lime-600/80",
            itemColor: "text-lime-600",
            imagePosition: "left",
            stats: [
                { label: "Goal Types", value: "8" },
                { label: "Completion Rate", value: "76%" },
                { label: "Milestones", value: "Custom" },
            ],
            features: [
                "Weight loss/gain goals",
                "Strength progression targets",
                "Habit building streaks",
                "Deadline countdowns",
            ],
        },
        {
            title: "Gamification Engine",
            description:
                "Stay motivated with achievements, XP points, level progression, and streak counters. Make fitness engaging without sacrificing sophistication.",
            icon: Trophy,
            color: "from-yellow-500/50 to-yellow-600/80",
            itemColor: "text-yellow-600",
            imagePosition: "right",
            stats: [
                { label: "Achievement Tiers", value: "50+" },
                { label: "XP Rewards", value: "Dynamic" },
                { label: "Leaderboards", value: "Private" },
            ],
            features: [
                "Daily streak tracking",
                "Level progression system",
                "Unlockable achievements",
                "Challenge competitions",
            ],
        },
        {
            title: "Health Metrics Calculator",
            description:
                "Calculate and track essential health metrics including BMI, BMR, body fat percentage, and recommended caloric intake based on your goals.",
            icon: HeartPulse,
            color: "from-indigo-500/50 to-indigo-600/80",
            itemColor: "text-indigo-600",
            imagePosition: "left",
            stats: [
                { label: "Metrics", value: "15+" },
                { label: "Accuracy", value: "Medical-grade" },
                { label: "Updates", value: "Real-time" },
            ],
            features: [
                "BMI & BMR calculators",
                "Body composition tracking",
                "Heart rate zones",
                "VO2 estimation",
            ],
        },
        {
            title: "Admin & Trainer Dashboard",
            description:
                "Professional tools for trainers and coaches. Manage clients, assign workouts, track progress, and communicate effectively from one dashboard.",
            icon: UserCog,
            color: "from-[#b9ba8b] to-[#786f4a]",
            itemColor: "text-[#786f4a]",
            imagePosition: "right",
            stats: [
                { label: "Client Slots", value: "Unlimited" },
                { label: "Templates", value: "Reusable" },
                { label: "Reports", value: "Automated" },
            ],
            features: [
                "Client management",
                "Workout assignment",
                "Progress monitoring",
                "Communication tools",
            ],
        },
        {
            title: "Performance Reports",
            description:
                "Receive automated performance summaries with key insights, achievements, and recommendations. Download and share professional reports.",
            icon: FileText,
            color: "from-green-500/50 to-green-600/80",
            itemColor: "text-green-600",
            imagePosition: "left",
            stats: [
                { label: "Report Types", value: "5" },
                { label: "Frequency", value: "Auto" },
                { label: "Formats", value: "PDF" },
            ],
            features: [
                "Weekly performance summaries",
                "Monthly progress reports",
                "Achievement highlights",
                "Comparative analytics",
            ],
        },
    ];

    return (
        <section className="py-16 px-4 bg-background text-foreground">
            <div className="space-y-12">
                {features.map((feature, index) => (
                    <Feature key={index} {...feature} />
                ))}
            </div>
        </section>
    );
}