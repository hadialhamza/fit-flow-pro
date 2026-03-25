import Modal from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import {
  Play,
  Dumbbell,
  Activity,
  ShieldCheck,
  Tag,
  Target,
  Zap,
} from "lucide-react";

export default function ExerciseDetailsModal({ isOpen, onClose, exercise }) {
  if (!exercise) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={exercise.name || "Exercise Details"}
      description={`Category: ${exercise.category}`}
      maxWidth="max-w-2xl"
    >
      <div className="p-6 space-y-6">
        {/* Cover GIF/Thumbnail Area */}
        <div className="relative aspect-video rounded-xl overflow-hidden bg-card/50 border border-border/50 group">
          <Image
            src={
              exercise.media?.gifUrl ||
              "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=450&fit=crop"
            }
            alt={exercise.name || "Exercise"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            unoptimized={!!exercise.media?.gifUrl}
          />
        </div>

        {/* Tags and Stats Row */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider border border-primary/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            {exercise.difficulty}
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider border border-secondary/20">
            <Tag className="w-3.5 h-3.5" />
            {exercise.category}
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground/5 text-foreground/80 text-xs font-bold uppercase tracking-wider border border-border/50">
            <Dumbbell className="w-3.5 h-3.5" />
            {exercise.equipment || "Bodyweight"}
          </span>
          {exercise.bodyPart && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 text-purple-500 text-xs font-bold uppercase tracking-wider border border-purple-500/20">
              <Activity className="w-3.5 h-3.5" />
              {exercise.bodyPart}
            </span>
          )}
          {exercise.target && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-500/10 text-orange-500 text-xs font-bold uppercase tracking-wider border border-orange-500/20">
              <Target className="w-3.5 h-3.5" />
              {exercise.target}
            </span>
          )}
        </div>

        {/* Description */}
        {exercise.description && (
          <div className="space-y-2">
            <h4 className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Zap className="w-4 h-4 text-primary" />
              Description
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {exercise.description}
            </p>
          </div>
        )}

        {/* Instructions */}
        {exercise.instructions && exercise.instructions.length > 0 && (
          <div className="space-y-3 bg-card/30 p-4 rounded-xl border border-border/40">
            <h4 className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Activity className="w-4 h-4 text-primary" />
              How to perform:
            </h4>
            <ol className="space-y-2.5 text-sm text-muted-foreground">
              {exercise.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-3 leading-relaxed">
                  <span className="w-6 h-6 shrink-0 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Secondary Muscles */}
        {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
          <div className="pt-1">
            <h5 className="text-xs font-bold text-muted-foreground uppercase mb-2">
              Secondary Muscles:
            </h5>
            <div className="flex flex-wrap gap-2">
              {exercise.secondaryMuscles.map((muscle, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-medium bg-muted px-2.5 py-1 rounded-md text-foreground/70 capitalize"
                >
                  {muscle}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2">
          <Button onClick={onClose} className="w-full">
            Understood
          </Button>
        </div>
      </div>
    </Modal>
  );
}
