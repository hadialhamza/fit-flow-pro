"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Ruler,
  Weight,
  User,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { customToast } from "@/components/ui/customToast";
import { useUpdateMetrics, useUser } from "@/hooks/useAuth";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";

// Simplified activity levels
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

export default function OnboardingForm() {
  const router = useRouter();
  const { data: user, isLoading: isUserLoading } = useUser();
  const { mutate: updateMetrics, isPending } = useUpdateMetrics();

  useEffect(() => {
    if (!isUserLoading) {
      if (!user) {
        router.push("/login");
      } else if (user.isProfileComplete) {
        router.push("/dashboard");
      }
    }
  }, [user, isUserLoading, router]);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    activityLevel: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step === 1 && (!formData.age || !formData.gender)) {
      customToast.error(
        "Missing Fields",
        "Please fill in your age and gender.",
      );
      return;
    }
    if (step === 2 && (!formData.height || !formData.weight)) {
      customToast.error(
        "Missing Fields",
        "Please fill in your height and weight.",
      );
      return;
    }
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    if (!formData.activityLevel) {
      customToast.error("Missing Fields", "Please select an activity level.");
      return;
    }

    updateMetrics(formData, {
      onSuccess: () => {
        customToast.success("Profile Updated!", "Calculating your metrics...");
        router.push("/dashboard");
      },
      onError: (error) => {
        customToast.error(
          "Save Failed",
          error.response?.data?.message || "Failed to save profile.",
        );
      },
    });
  };

  if (isUserLoading || !user || user.isProfileComplete) {
    return (
      <div className="min-h-100 flex items-center justify-center border border-border/10 rounded-xl" />
    );
  }

  return (
    <Card className="w-full border-border bg-background" hoverEffect={false}>
      <CardHeader className="text-center space-y-2 pb-6">
        <CardTitle className="text-3xl font-heading font-bold text-primary">
          Let&apos;s Personalize It
        </CardTitle>
        <CardDescription className="text-base">
          Step {step} of 3:{" "}
          {step === 1
            ? "Basic Information"
            : step === 2
              ? "Body Metrics"
              : "Daily Activity Level"}
        </CardDescription>

        {/* Global Progress Bar */}
        <div className="w-full h-2 bg-secondary rounded-full mt-4 overflow-hidden relative">
          <motion.div
            className="absolute top-0 left-0 h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${(step / 3) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </CardHeader>

      <CardContent className="min-h-80 relative overflow-hidden px-8">
        <AnimatePresence mode="wait">
          {/* STEP 1: Basic Info */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 pt-2"
            >
              <InputGroup
                label="How old are you?"
                type="number"
                name="age"
                placeholder="Years (e.g., 25)"
                value={formData.age}
                onChange={handleChange}
                icon={<User size={18} />}
                required
              />

              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground block">
                  Biological Gender
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {["Male", "Female", "Other"].map((gen) => (
                    <button
                      key={gen}
                      type="button"
                      onClick={() => setFormData({ ...formData, gender: gen })}
                      className={`py-3 px-2 rounded-xl border-2 transition-all font-medium text-sm ${
                        formData.gender === gen
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:border-border/80 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {gen}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Body Metrics */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 pt-2"
            >
              <InputGroup
                label="Height (cm)"
                type="number"
                name="height"
                placeholder="e.g., 175"
                value={formData.height}
                onChange={handleChange}
                icon={<Ruler size={18} />}
                required
              />
              <InputGroup
                label="Weight (kg)"
                type="number"
                name="weight"
                placeholder="e.g., 70"
                value={formData.weight}
                onChange={handleChange}
                icon={<Weight size={18} />}
                required
              />
            </motion.div>
          )}

          {/* STEP 3: Activity Level */}
          {step === 3 && (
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
                    onClick={() =>
                      setFormData({ ...formData, activityLevel: act.id })
                    }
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
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {act.desc}
                      </p>
                    </div>
                    {formData.activityLevel === act.id && (
                      <CheckCircle2 className="text-primary" size={20} />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t border-border px-8 pt-6">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={step === 1 || isPending}
          icon={<ArrowLeft />}
          iconPlacement="left"
        >
          Back
        </Button>

        {step < 3 ? (
          <Button
            onClick={handleNext}
            icon={<ArrowRight />}
            iconPlacement="right"
          >
            Continue
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            isLoading={isPending}
            icon={<CheckCircle2 />}
            iconPlacement="right"
          >
            Complete Profile
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
