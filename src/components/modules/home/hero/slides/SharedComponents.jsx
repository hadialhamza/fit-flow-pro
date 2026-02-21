import { motion } from "motion/react";
import { CheckCircle2, Circle, Flame, Droplets, Clock } from "lucide-react";

export const StatItem = ({ icon: Icon, iconClass, value, label }) => (
  <div className="flex flex-col items-center gap-0.5 flex-1 py-2.5">
    <Icon className={`w-4 h-4 mb-0.5 ${iconClass}`} />
    <span className="text-sm font-bold text-foreground">{value}</span>
    <span className="text-[11px] text-muted-foreground">{label}</span>
  </div>
);

export const WorkoutRow = ({ name, sets, done }) => (
  <div className="flex items-center justify-between py-2 border-b border-border/40 last:border-0">
    <div className="flex items-center gap-2.5">
      {done ? (
        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
      ) : (
        <Circle className="w-4 h-4 text-muted-foreground/35 shrink-0" />
      )}
      <span
        className={`text-sm ${done ? "text-foreground" : "text-muted-foreground"}`}
      >
        {name}
      </span>
    </div>
    <span className="text-xs text-muted-foreground">{sets}</span>
  </div>
);
