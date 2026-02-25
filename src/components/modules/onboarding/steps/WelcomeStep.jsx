import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function WelcomeStep() {
  return (
    <motion.div
      key="step0"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 pt-2 text-center flex flex-col items-center justify-center h-full"
    >
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-2">
        <span className="text-4xl">👋</span>
      </div>
      <h3 className="text-2xl font-bold text-foreground">
        Let&apos;s get you set up!
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
        Before building your personalized dashboard, we need some basic
        information to precisely calculate your{" "}
        <strong className="text-primary font-medium">BMI</strong>,{" "}
        <strong className="text-primary font-medium">BMR</strong>, and{" "}
        <strong className="text-primary font-medium">TDEE</strong> (Total Daily
        Energy Expenditure).
      </p>

      <div className="bg-secondary/40 border border-border/50 rounded-xl p-4 mt-4 w-full max-w-sm text-sm text-left">
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex items-center gap-3">
            <CheckCircle2 size={18} className="text-primary shrink-0" />{" "}
            Provides accurate health insights
          </li>
          <li className="flex items-center gap-3">
            <CheckCircle2 size={18} className="text-primary shrink-0" /> Tailors
            fitness & diet plans
          </li>
          <li className="flex items-center gap-3">
            <CheckCircle2 size={18} className="text-primary shrink-0" /> 100%
            private and secure data
          </li>
        </ul>
      </div>
    </motion.div>
  );
}
