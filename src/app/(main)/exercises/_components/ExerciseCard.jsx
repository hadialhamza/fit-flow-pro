import { Dumbbell, Play } from 'lucide-react';
import React from 'react'

export default function ExerciseCard({ exercise, onClick }) {

    const difficultyColors = {
        Beginner:
            "from-green-500/10 to-green-600/20 border-green-500/50 text-green-500",
        Intermediate:
            "from-yellow-500/10 to-yellow-600/20 border-orange-500/50 text-yellow-500",
        Expert:
            "from-red-500/10 to-red-600/20 border-red-500/50 text-red-500",
    };

    const image = exercise.images?.[0];

    return (
        <div
            onClick={onClick}
            className="group bg-secondary border border-border rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all cursor-pointer"
        >

            {/* Image */}
            <div className="relative h-44 overflow-hidden bg-muted flex items-center justify-center">
                <img
                    src={image}
                    alt={exercise.name}
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.nextSibling.style.display = "flex";
                    }}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="hidden items-center justify-center h-full w-full">
                    <Dumbbell className="w-12 h-12 text-muted-foreground" />
                </div>

                {/* Hover Play */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                        <Play className="w-5 h-5 text-white ml-1" fill="currentColor" />
                    </div>
                </div>

                {/* Difficulty */}
                <div
                    className={`absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-semibold bg-linear-to-r border backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-0 ${difficultyColors[exercise.difficulty]}`}
                >
                    {exercise.difficulty}
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="font-semibold mb-3 line-clamp-1">
                    {exercise.name}
                </h3>

                <div className="flex flex-wrap gap-2 mb-3">

                    {exercise.bodyParts.map(part => (
                        <span key={part} className="text-xs px-2.5 py-1 bg-linear-to-r from-purple-400/10 to-purple-400/30 text-foreground rounded">
                            {part}
                        </span>
                    ))}

                    {exercise.equipment.map(eq => (
                        <span key={eq} className="text-xs px-2.5 py-1 bg-linear-to-r from-indigo-400/10 to-indigo-400/30 text-foreground rounded">
                            {eq}
                        </span>
                    ))}
                </div>

                <button className="w-full py-1.5 text-sm rounded-lg border border-border hover:bg-primary hover:text-white transition">
                    View Details
                </button>
            </div>
        </div>
    )
}