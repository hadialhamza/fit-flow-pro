import Modal from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { Play, Dumbbell, Activity, ShieldCheck, Tag } from "lucide-react";

export default function ExerciseDetailsModal({ isOpen, onClose, exercise }) {
  if (!exercise) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={exercise.title || "Exercise Details"}
      description={`Category: ${exercise.category}`}
      maxWidth="max-w-xl"
    >
      <div className="p-6 space-y-6">
        {/* Cover Video/Thumbnail Area */}
        <div className="relative aspect-video rounded-xl overflow-hidden bg-card/50 border border-border/50 group">
          <Image
            src={
              exercise.thumbnail ||
              "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=450&fit=crop"
            }
            alt={exercise.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {exercise.videoUrl && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-all group-hover:bg-black/50">
              <button className="w-16 h-16 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 transition-transform">
                <Play className="w-6 h-6 ml-1" />
              </button>
            </div>
          )}
        </div>

        {/* Tags and Stats Row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider border border-primary/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            {exercise.level}
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider border border-secondary/20">
            <Tag className="w-3.5 h-3.5" />
            {exercise.category}
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground/5 text-foreground/80 text-xs font-bold uppercase tracking-wider border border-border/50">
            <Dumbbell className="w-3.5 h-3.5" />
            {exercise.equipment || "Bodyweight"}
          </span>
        </div>

        {/* Instructions */}
        <div className="space-y-3 bg-card/30 p-4 rounded-xl border border-border/40">
          <h4 className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Activity className="w-4 h-4 text-primary" />
            How to perform:
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {exercise.instructions ||
              "Instructions for this exercise are currently unavailable. Consult a trainer for guidance."}
          </p>

          {exercise.musclesTargeted && exercise.musclesTargeted.length > 0 && (
            <div className="pt-3 mt-3 border-t border-border/50">
              <h5 className="text-xs font-bold text-muted-foreground uppercase mb-2">
                Muscles Targeted:
              </h5>
              <div className="flex flex-wrap gap-2">
                {exercise.musclesTargeted.map((muscle, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-medium bg-muted px-2 py-0.5 rounded-md text-foreground/70"
                  >
                    {muscle}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="pt-2">
          <Button onClick={onClose} className="w-full">
            Understood
          </Button>
        </div>
      </div>
    </Modal>
  );
}
