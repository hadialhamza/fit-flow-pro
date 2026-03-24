import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const activityLevels = [
  {
    id: "sedentary",
    label: "Not Very Active",
    desc: "Desk job, little to no formal exercise",
    icon: "🛋️",
  },
  {
    id: "lightly_active",
    label: "Lightly Active",
    desc: "Light daily activity or exercise 1-3 days/week",
    icon: "🚶‍♂️",
  },
  {
    id: "moderately_active",
    label: "Active",
    desc: "Moderate exercise or sports 3-5 days/week",
    icon: "🏃‍♂️",
  },
  {
    id: "very_active",
    label: "Very Active",
    desc: "Hard exercise or sports 6-7 days/week",
    icon: "🏋️‍♂️",
  },
  {
    id: "extra_active",
    label: "Extremely Active",
    desc: "Physical job or intense training twice a day",
    icon: "🔥",
  },
];

export default function ActivityLevelStep({ formData, setFormData }) {
  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-3 pt-2"
    >
      <label className="text-sm font-medium text-foreground block mb-1">
        Select your daily activity pattern
      </label>
      <div className="grid gap-3">
        {activityLevels.map((act) => (
          <button
            key={act.id}
            type="button"
            onClick={() => setFormData({ ...formData, activityLevel: act.id })}
            className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
              formData.activityLevel === act.id
                ? "border-primary bg-primary/10"
                : "border-border hover:border-border/80"
            }`}
          >
            <span className="text-2xl opacity-90">{act.icon}</span>
            <div className="flex-1">
              <h4
                className={`font-semibold ${
                  formData.activityLevel === act.id
                    ? "text-primary"
                    : "text-foreground"
                }`}
              >
                {act.label}
              </h4>
              <p className="text-xs text-muted-foreground mt-0.5">{act.desc}</p>
            </div>
            {formData.activityLevel === act.id && (
              <CheckCircle2 className="text-primary" size={20} />
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
