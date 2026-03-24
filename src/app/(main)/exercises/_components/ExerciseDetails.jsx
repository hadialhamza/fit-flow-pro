"use client";

import { X, Play, CheckCircle, AlertCircle, TrendingUp, Dumbbell, Activity } from "lucide-react";
import { useEffect } from "react";

export default function ExerciseDetails({ exercise, exercises, onClose }) {

    // Prevent Body Scroll
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    // Close with ESC
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleEscape);

        return () => window.removeEventListener("keydown", handleEscape);
    }, [onClose]);

    const relatedExercises = exercises
        ?.filter(ex => ex.id !== exercise.id)
        ?.map(ex => {

            let score = 0;

            if (ex.bodyParts?.some(p => exercise.bodyParts.includes(p))) score += 3;
            if (ex.primaryMuscles?.some(p => exercise.primaryMuscles.includes(p))) score += 2;
            if (ex.secondaryMuscles?.some(p => exercise.secondaryMuscles.includes(p))) score += 1;

            return { ...ex, score };
        })
        ?.filter(ex => ex.score > 0)
        ?.sort((a, b) => b.score - a.score)
        ?.slice(0, 4);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">

            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-6xl max-h-[95vh] overflow-y-auto bg-background border border-border rounded-xl shadow-2xl">

                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 z-10 w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:bg-muted transition cursor-pointer"
                >
                    <X className="w-5 h-5 text-muted-foreground hover:text-red-400" />
                </button>

                <div className="grid lg:grid-cols-2 gap-8 p-7">

                    {/* Left Side */}
                    <div className="space-y-6">

                        {/* Main preview */}
                        <div className="relative aspect-video bg-muted rounded-2xl overflow-hidden">
                            <img
                                src={exercise.images}
                                alt={exercise.name}
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                    e.currentTarget.nextSibling.style.display = "flex";
                                }}
                                className="w-full h-full object-cover"
                            />

                            <div className="hidden items-center justify-center h-full w-full">
                                <Dumbbell className="w-20 h-20 text-muted-foreground" />
                            </div>

                            {/* <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <button className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                                    <Play className="w-7 h-7 text-white ml-1" fill="currentColor" />
                                </button>
                            </div> */}
                        </div>

                        {/* Target Muscles */}
                        <div className="bg-secondary/70 border border-border rounded-2xl p-6">
                            <h3 className="text-lg font-semibold flex items-center gap-3 mb-4">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                Target Muscles
                            </h3>

                            <div className="mb-4">
                                <p className="text-sm text-muted-foreground mb-2">
                                    Primary
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {exercise.primaryMuscles.map((m) => (
                                        <span
                                            key={m}
                                            className="px-3 py-1 text-sm rounded-lg bg-primary/10 border border-primary/40 text-primary"
                                        >
                                            {m}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-muted-foreground mb-2">
                                    Secondary
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {exercise.secondaryMuscles.map((m) => (
                                        <span
                                            key={m}
                                            className="px-3 py-1 text-sm rounded-lg bg-accent/10 border border-accent/40 text-accent"
                                        >
                                            {m}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Thumbnail Previews */}
                        <div className="grid grid-cols-4 gap-3">
                            {exercise.images
                                ?.filter(img => img)
                                .map((img, i) => (
                                    <div
                                        key={i}
                                        className="aspect-video bg-muted rounded-lg border border-border overflow-hidden hover:shadow-lg transition flex items-center justify-center"
                                    >
                                        <img
                                            src={img}
                                            alt={`thumbnail-${i}`}
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                                e.currentTarget.nextSibling.style.display = "flex";
                                            }}
                                            className="w-full h-full object-cover"
                                        />

                                        <div className="hidden items-center justify-center h-full w-full">
                                            <Dumbbell className="w-6 h-6 text-muted-foreground" />
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>

                    {/* Right Side */}

                    <div className="space-y-6">

                        {/* Title */}
                        <h2 className="text-3xl font-bold">
                            {exercise.title}
                        </h2>

                        {/* Meta */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2.5">
                                <Activity className="h-4.5 w-4.5" />
                                {exercise.bodyParts?.map(part => (
                                    <span key={part} className="px-3 py-1 rounded-lg text-sm bg-linear-to-r from-purple-400/10 to-purple-400/30 border border-purple-500/30 text-foreground">
                                        {part}
                                    </span>
                                ))}
                            </div>

                            <div className="flex items-center gap-2.5">
                                <Dumbbell className="h-4.5 w-4.5" />
                                {exercise.equipment.map(eq => (
                                    <span key={eq} className="px-3 py-1 rounded-lg text-sm bg-linear-to-r from-indigo-400/10 to-indigo-400/30 border border-indigo-500/30 text-foreground">
                                        {eq}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground leading-relaxed">
                            {exercise.description}
                        </p>

                        {/* Instructions */}
                        <div className="bg-secondary/80 border border-border rounded-2xl p-6">
                            <h3 className="text-lg font-semibold mb-4">
                                How to Perform
                            </h3>

                            <ol className="space-y-3 text-sm">

                                {exercise.instructions?.map((step, i) => (
                                    <li key={i} className="flex gap-3">
                                        <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">
                                            {i + 1}
                                        </span>
                                        {step}
                                    </li>
                                ))}
                            </ol>
                        </div>

                        {/* Sets */}
                        <div>
                            <h3 className="font-bold text-lg mb-3">
                                Recommended Sets & Reps
                            </h3>

                            <div className="grid grid-cols-3 gap-3">
                                <Box title="Beginner" value={exercise.sets?.beginner} />
                                <Box title="Intermediate" value={exercise.sets?.intermediate} />
                                <Box title="Expert" value={exercise.sets?.expert} />
                            </div>
                        </div>

                        {/* Tips */}
                        <div className="bg-linear-to-r from-orange-400/20 to-orange-400/30 mt-6 rounded-lg shadow-xl p-6">
                            <h3 className="flex items-center gap-2 font-semibold mb-4">
                                <AlertCircle className="w-5 h-5 text-gray-500" />
                                Pro Tips
                            </h3>

                            <ul className="space-y-2 text-sm">

                                {exercise.tips?.map((tip, i) => (
                                    <li key={i} className="flex gap-3">
                                        <CheckCircle className="w-4 h-4 text-accent mt-0.5" />
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="h-px my-3 bg-linear-to-r from-transparent via-cyan-500/30 to-transparent max-w-6xl mx-auto"></div>

                {/* Related Exercises */}
                <div className="p-8">
                    <h3 className="text-xl font-bold mb-6">
                        Similar Exercises
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                        {relatedExercises.map((item) => {

                            const image = item.images?.[0];

                            return (
                                <button
                                    key={item.id}
                                    className="bg-secondary border border-border rounded-lg p-4 hover:-translate-y-1 hover:shadow-lg transition text-left"
                                >
                                    <div className="aspect-video bg-muted-foreground/20 rounded-lg mb-3 overflow-hidden">
                                        <img
                                            src={image}
                                            alt={item.name}
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                                e.currentTarget.nextSibling.style.display = "flex";
                                            }}
                                            className="w-full h-full object-cover"
                                        />

                                        <div className="hidden items-center justify-center h-full w-full">
                                            <Dumbbell className="w-8 h-8 text-muted-foreground" />
                                        </div>
                                    </div>

                                    <h4 className="font-semibold text-sm mb-2">
                                        {item.name}
                                    </h4>

                                    <span className="text-xs px-2 py-1 bg-linear-to-r from-purple-400/10 to-purple-400/30 border border-purple-500/30 rounded text-foreground">
                                        {item.bodyParts[0]}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div >
    );
}

function Box({ title, value }) {

    const sets = value?.sets;
    const reps = value?.reps;

    return (
        <div className="bg-muted border border-border shadow-md rounded-xl p-4 text-center">
            <p className="text-sm text-muted-foreground mb-2">{title}</p>

            <p className="font-semibold">
                {sets && reps ? `${sets} × ${reps}` : "—"}
            </p>
        </div>
    );
}