"use client";

import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Activity, Flame, Scale, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Helper to determine BMI category and color
const getBmiInfo = (bmi) => {
  if (bmi < 18.5)
    return {
      label: "Underweight",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    };
  if (bmi >= 18.5 && bmi <= 24.9)
    return {
      label: "Normal Weight",
      color: "text-green-500",
      bg: "bg-green-500/10",
    };
  if (bmi >= 25 && bmi <= 29.9)
    return {
      label: "Overweight",
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    };
  return { label: "Obese", color: "text-red-500", bg: "bg-red-500/10" };
};

export default function OnboardingCompletionModal({
  isOpen,
  metrics,
  onContinue,
}) {
  if (!metrics) return null;

  const { bmi, bmr, tdee } = metrics;
  const bmiInfo = getBmiInfo(bmi);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={onContinue}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-lg bg-background border border-border rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden"
          >
            {/* Background design elements */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative flex flex-col items-center text-center space-y-6">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2, bounce: 0.5 }}
                className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-2"
              >
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </motion.div>

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
                  Profile Complete!
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base">
                  Here are your personalized body metrics. We will use these to
                  tailor your FitFlow Pro experience.
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-4">
                {/* BMI Card (Full width on small screens) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className={`col-span-1 sm:col-span-2 flex flex-col items-center justify-center p-5 rounded-2xl border border-border ${bmiInfo.bg}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Scale className={`w-5 h-5 ${bmiInfo.color}`} />
                    <span className="text-sm font-semibold text-foreground uppercase tracking-wider">
                      BMI SCORE
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-foreground">
                      {bmi}
                    </span>
                  </div>
                  <span
                    className={`text-sm font-semibold mt-1 ${bmiInfo.color}`}
                  >
                    {bmiInfo.label}
                  </span>
                </motion.div>

                {/* BMR Card */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col items-center justify-center p-5 rounded-2xl border border-border bg-secondary/5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-semibold text-foreground uppercase tracking-wider">
                      BMR
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold text-foreground">
                      {bmr}
                    </span>
                    <span className="text-sm text-muted-foreground font-medium">
                      kcal
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 text-center">
                    Resting calories
                  </span>
                </motion.div>

                {/* TDEE Card */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col items-center justify-center p-5 rounded-2xl border border-border bg-secondary/5"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <span className="text-sm font-semibold text-foreground uppercase tracking-wider">
                      TDEE
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold text-foreground">
                      {tdee}
                    </span>
                    <span className="text-sm text-muted-foreground font-medium">
                      kcal
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 text-center">
                    Maintenance calories
                  </span>
                </motion.div>
              </div>

              {/* Action Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="w-full pt-4 relative z-10"
              >
                <Button
                  onClick={onContinue}
                  className="w-full py-6 text-lg"
                  icon={<ArrowRight />}
                  iconPlacement="right"
                >
                  Continue to Dashboard
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
