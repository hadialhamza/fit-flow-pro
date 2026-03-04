"use client";

import React, { useState } from "react";
import {
    Dumbbell,
    Plus,
    Search,
    Filter,
    Play,
    Edit2,
    Trash2,
    Image as ImageIcon,
    Tag,
    Layers,
    MoveUpRight,
    Check
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const ExerciseLibraryPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");

    const categories = ["all", "Strength", "Cardio", "HIIT", "Flexibility", "Yoga"];

    const exercises = [
        { id: 1, title: "Standard Push-Ups", category: "Strength", level: "Beginner", equipment: "None", videoUrl: true, thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop" },
        { id: 2, title: "Dumbbell Overhead Press", category: "Strength", level: "Intermediate", equipment: "Dumbbells", videoUrl: true, thumbnail: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&h=300&fit=crop" },
        { id: 3, title: "Burpees", category: "HIIT", level: "Expert", equipment: "None", videoUrl: true, thumbnail: "https://images.unsplash.com/photo-1599058917232-d750c185967c?w=400&h=300&fit=crop" },
        { id: 4, title: "Mountain Climbers", category: "Cardio", level: "Beginner", equipment: "None", videoUrl: false, thumbnail: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?w=400&h=300&fit=crop" },
        { id: 5, title: "Pistol Squats", category: "Strength", level: "Expert", equipment: "None", videoUrl: true, thumbnail: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop" },
        { id: 6, title: "Sun Salutation", category: "Yoga", level: "Beginner", equipment: "Yoga Mat", videoUrl: true, thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop" },
    ];

    const filteredExercises = exercises.filter(ex =>
        (activeCategory === "all" || ex.category === activeCategory) &&
        ex.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                        <Layers className="h-4 w-4" /> Content Repository
                    </div>
                    <h1 className="text-3xl font-black tracking-tight">Exercise & Content Library</h1>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" icon={<Tag className="w-4 h-4" />}>Manage Categories</Button>
                    <Button icon={<Plus className="w-4 h-4" />}>Add Exercise</Button>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="w-full md:flex-1">
                    <InputGroup
                        placeholder="Search exercises by title..."
                        icon={Search}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-12 border-border/50 bg-card/50"
                    />
                </div>
                <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl w-full md:w-auto overflow-x-auto hide-scrollbar">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap",
                                activeCategory === cat ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Exercise Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {filteredExercises.map((ex, i) => (
                        <motion.div
                            key={ex.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: i * 0.05 }}
                        >
                            <Card className="group border-border/50 bg-card/60 backdrop-blur-xl rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 shadow-xl shadow-black/5">
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={ex.thumbnail}
                                        alt={ex.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                                    <div className="absolute top-3 left-3 flex gap-2">
                                        <span className="px-2 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] font-black uppercase text-white tracking-widest border border-white/10">
                                            {ex.category}
                                        </span>
                                    </div>

                                    {ex.videoUrl && (
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <div className="h-12 w-12 rounded-full bg-primary/90 flex items-center justify-center text-white shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-500">
                                                <Play className="h-5 w-5 fill-current" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <CardContent className="p-5">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-base font-black tracking-tight group-hover:text-primary transition-colors line-clamp-1">{ex.title}</h3>
                                        <span className={cn(
                                            "text-[10px] font-black uppercase tracking-widest",
                                            ex.level === "Beginner" ? "text-green-500" :
                                                ex.level === "Intermediate" ? "text-orange-500" : "text-red-500"
                                        )}>
                                            {ex.level}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
                                        <Dumbbell className="h-3 w-3" />
                                        <span>{ex.equipment}</span>
                                    </div>

                                    <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                                        <button className="flex-1 px-3 py-2 rounded-lg bg-secondary/50 text-xs font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2">
                                            <Edit2 className="h-3.5 w-3.5" /> Edit
                                        </button>
                                        <button className="px-3 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all">
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Add New Placeholder Card */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-2 border-dashed border-border/50 rounded-2xl flex flex-col items-center justify-center p-8 hover:border-primary/50 cursor-pointer transition-all group gap-4 bg-primary/5"
                >
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg shadow-primary/5">
                        <Plus className="h-8 w-8" />
                    </div>
                    <div className="text-center">
                        <p className="font-black text-sm uppercase tracking-widest">Add New Content</p>
                        <p className="text-xs text-muted-foreground mt-1">Upload tutorials, form gifs or instructions</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ExerciseLibraryPage;
