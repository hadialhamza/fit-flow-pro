import { Activity, Dumbbell, Play } from 'lucide-react';
import React from 'react'

export default function ExerciseCard({ exercise, onClick }) {

    return (
        <div
            onClick={onClick}
            className="group bg-secondary/70 border border-border/70 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 transition-all cursor-pointer"
        >

            {/* Image */}
            <div className="relative h-44 overflow-hidden bg-muted flex items-center justify-center">
                <img
                    src={exercise.images}
                    alt={exercise.title}
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextSibling.style.display = "flex";
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                {/* Category */}
                <div
                    className="absolute top-3 left-3 flex flex-wrap gap-1.5 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-0"
                >
                    {exercise.category.map(cat => (
                        <span
                            key={cat}
                            className="text-xs px-2.5 py-1 bg-linear-to-r from-black/40 to-black/50 text-white font-semibold rounded-full"
                        >
                            {cat}
                        </span>
                    ))}
                </div>

                {/* Hover Play */}
                {/* <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                        <Play className="w-5 h-5 text-white ml-1" fill="currentColor" />
                    </div>
                </div> */}
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
                <h3 className="font-black tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                    {exercise.title}
                </h3>

                <div className="flex items-center gap-1">
                    <Activity className="h-3.5 w-3.5" />
                    {exercise.bodyParts?.map(part => (
                        <span
                            key={part}
                            className="text-xs px-2.5 py-1 bg-linear-to-r from-purple-400/10 to-purple-400/30 text-foreground rounded"
                        >
                            {part}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-1">
                    <Dumbbell className="h-3.5 w-3.5" />
                    {exercise.equipment.map(eq => (
                        <span
                            key={eq}
                            className="text-xs px-2.5 py-1 bg-linear-to-r from-indigo-400/10 to-indigo-400/30 text-foreground rounded"
                        >
                            {eq}
                        </span>
                    ))}
                </div>

                {/* <button className="w-full py-1.5 text-sm rounded-lg border border-border hover:bg-primary hover:text-white transition">
                    View Details
                </button> */}
            </div>
        </div>
    )
}