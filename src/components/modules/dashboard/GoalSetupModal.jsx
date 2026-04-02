"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingDown,
  TrendingUp,
  Scale,
  Target,
  Flame,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  X,
  Zap,
  Turtle,
  Gauge,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useUser } from "@/hooks/useAuth";
import { useSaveGoal, useLogWeight } from "@/hooks/useGoalSetup";
import { customToast } from "@/components/ui/customToast";
import Modal from "@/components/ui/Modal";
import InputGroup from "@/components/ui/InputGroup";
import { DatePicker } from "@/components/ui/DatePicker";
import axiosInstance from "@/lib/axios";

// Helper component for rendering AI hints within the steps
function AIPredictionHint({ loading, text }) {
  if (loading) {
    return (
      <div className="flex gap-3 items-center bg-blue-500/5 p-3.5 rounded-xl border border-blue-500/10 animate-pulse mt-4">
        <Sparkles size={16} className="text-blue-400 shrink-0" />
        <div className="space-y-2 flex-1">
          <div className="h-2.5 bg-blue-500/20 rounded w-full"></div>
          <div className="h-2.5 bg-blue-500/20 rounded w-4/5"></div>
        </div>
      </div>
    );
  }
  if (!text) return null;

  return (
    <div className="flex gap-3 items-start bg-blue-500/5 p-3.5 rounded-xl border border-blue-500/10 mt-4 relative overflow-hidden group transition-all hover:bg-blue-500/10">
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-400/10 rounded-full blur-2xl -mt-8 -mr-8 pointer-events-none" />
      <Sparkles
        size={18}
        className="text-blue-500 dark:text-blue-400 shrink-0 mt-0.5 relative z-10"
      />
      <p className="text-xs text-muted-foreground leading-relaxed relative z-10">
        <strong className="text-blue-600 dark:text-blue-400 font-bold block mb-0.5">
          AI Suggests ✨
        </strong>
        {text}
      </p>
    </div>
  );
}

const GOAL_TYPES = [
  {
    id: "lose_weight",
    label: "Lose Weight",
    desc: "Shed body fat safely & sustainably",
    icon: TrendingDown,
    color: "text-green-500",
    border: "border-green-500/40",
    glow: "shadow-green-500/20",
    bg: "bg-green-500/10",
    activeBg: "bg-green-500/15",
  },
  {
    id: "maintain_weight",
    label: "Maintain Weight",
    desc: "Keep your current physique strong",
    icon: Scale,
    color: "text-blue-500",
    border: "border-blue-500/40",
    glow: "shadow-blue-500/20",
    bg: "bg-blue-500/10",
    activeBg: "bg-blue-500/15",
  },
  {
    id: "gain_muscle",
    label: "Gain Muscle",
    desc: "Build lean mass & strength",
    icon: TrendingUp,
    color: "text-yellow-500",
    border: "border-yellow-500/40",
    glow: "shadow-yellow-500/20",
    bg: "bg-yellow-500/10",
    activeBg: "bg-yellow-500/15",
  },
];

const PACE_OPTIONS = [
  {
    val: 0.25,
    label: "Slow & Steady",
    sublabel: "0.25 kg / week",
    desc: "Mild & highly sustainable",
    icon: Turtle,
    color: "text-green-500",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
  },
  {
    val: 0.5,
    label: "Balanced",
    sublabel: "0.50 kg / week",
    desc: "Moderate & standard",
    icon: Gauge,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
  },
  {
    val: 0.75,
    label: "Aggressive",
    sublabel: "0.75 kg / week",
    desc: "Challenging but doable",
    icon: Zap,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
  },
];

const TOTAL_STEPS = 4;

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export default function GoalSetupModal({ isOpen, onClose }) {
  const { data: user } = useUser();
  const { mutate: saveGoal, isPending } = useSaveGoal();

  const currentWeight = user?.weight || 70;
  const tdee = user?.calculatedMetrics?.tdee || 2000;
  const gender = user?.gender || "male";

  // Ideal weight range (Hamwi formula)
  const heightCm = user?.height || 170;
  const heightIn = heightCm / 2.54;
  const extraInches = heightIn - 60;
  const idealMin =
    gender === "female"
      ? Math.round(45.5 + 2.2 * extraInches)
      : Math.round(48 + 2.7 * extraInches);
  const idealMax = idealMin + 12;

  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [formData, setFormData] = useState({
    goalType: "lose_weight",
    targetWeight: currentWeight,
    deadline: "",
    weeklyPace: 0.5,
  });

  const [prediction, setPrediction] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (
      isOpen &&
      currentWeight &&
      tdee &&
      gender &&
      !prediction &&
      !user?.fitnessGoal
    ) {
      const loadPrediction = async () => {
        setLoadingAi(true);
        try {
          const res = await axiosInstance.post("/ai/goal-predictions", {
            weight: currentWeight,
            height: heightCm,
            bmi: user?.calculatedMetrics?.bmi,
            tdee: tdee,
            gender: gender,
            age: user?.age,
          });
          if (res.data?.success) {
            setPrediction(res.data.data);
          }
        } catch (e) {
          console.error(e);
        } finally {
          setLoadingAi(false);
        }
      };
      loadPrediction();
    }
  }, [isOpen, currentWeight, tdee, gender, user, heightCm, prediction]);

  // Track previous state for render-cycle adjustments (Fixes cascading render lint errors)
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      setStep(user?.fitnessGoal ? 0 : 1);
      setDir(1);
      setFormData({
        goalType: user?.fitnessGoal?.goalType || "lose_weight",
        targetWeight: user?.fitnessGoal?.targetWeight || currentWeight,
        deadline: user?.fitnessGoal?.deadline
          ? new Date(user.fitnessGoal.deadline).toISOString().split("T")[0]
          : "",
        weeklyPace: user?.fitnessGoal?.weeklyPace || 0.5,
      });
    }
  }

  // Auto-sync target weight for maintain mode during render
  if (
    formData.goalType === "maintain_weight" &&
    formData.targetWeight !== currentWeight
  ) {
    setFormData((p) => ({ ...p, targetWeight: currentWeight }));
  }

  const goNext = () => {
    setDir(1);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  };

  const goPrev = () => {
    setDir(-1);
    setStep((s) => Math.max(s - 1, 1));
  };

  // Calculate adjusted calories for step 4
  const weeklyPaceNum = Number(formData.weeklyPace);
  const dailyCalorieChange = (weeklyPaceNum * 7700) / 7;
  let adjustedCalories = tdee;
  if (formData.goalType === "lose_weight")
    adjustedCalories = tdee - dailyCalorieChange;
  else if (formData.goalType === "gain_muscle")
    adjustedCalories = tdee + dailyCalorieChange;

  const minCalories = gender === "female" ? 1200 : 1500;
  const isCapped =
    formData.goalType === "lose_weight" && adjustedCalories < minCalories;
  if (isCapped) adjustedCalories = minCalories;
  adjustedCalories = Math.round(adjustedCalories);

  // Feasibility check
  const weightDiff = Math.abs(Number(formData.targetWeight) - currentWeight);
  const requiredDays =
    formData.goalType === "maintain_weight" || weeklyPaceNum === 0
      ? 0
      : Math.ceil((weightDiff / weeklyPaceNum) * 7);
  const selectedDays = formData.deadline
    ? Math.ceil(
        (new Date(formData.deadline) - new Date()) / (1000 * 60 * 60 * 24),
      )
    : 0;
  const isUnrealistic =
    formData.goalType !== "maintain_weight" &&
    formData.deadline &&
    selectedDays < requiredDays &&
    weightDiff > 0;

  const handleConfirm = () => {
    if (formData.goalType !== "maintain_weight") {
      if (!formData.deadline) {
        customToast.error("Missing Field", "Please select a target date.");
        return;
      }
    }

    let deadlineDate = formData.deadline;
    if (formData.goalType === "maintain_weight") {
      const d = new Date();
      d.setFullYear(d.getFullYear() + 1);
      deadlineDate = d.toISOString().split("T")[0];
    }

    saveGoal(
      {
        goalType: formData.goalType,
        targetWeight: Number(formData.targetWeight) || currentWeight,
        deadline: deadlineDate,
        weeklyPace: formData.goalType === "maintain_weight" ? 0 : weeklyPaceNum,
      },
      {
        onSuccess: () => {
          customToast.success(
            "Goal Set!",
            "Your transformation journey begins now 🚀",
          );
          onClose();
        },
        onError: (err) => {
          customToast.error(
            "Failed",
            err.response?.data?.message || "Something went wrong.",
          );
        },
      },
    );
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 7);
  const minDateStr = minDate.toISOString().split("T")[0];

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Smart Goal Setting"
      description={`Step ${step} of ${TOTAL_STEPS}`}
      maxWidth="max-w-lg"
    >
      {/* Step Progress Bar (Skip for Step 0 because it's the weight log screen) */}
      {step > 0 && (
        <div className="px-6 py-3 bg-secondary/10">
          <div className="flex gap-1.5">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                  i + 1 <= step ? "bg-primary" : "bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Step Content */}
      <div className="relative px-6 py-5 min-h-72">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {step === 0 && (
              <StepZero
                currentWeight={currentWeight}
                onClose={onClose}
                onResetGoal={() => {
                  setDir(1);
                  setStep(1);
                }}
              />
            )}
            {step === 1 && (
              <StepOne
                formData={formData}
                setFormData={setFormData}
                prediction={prediction}
                loadingAi={loadingAi}
              />
            )}
            {step === 2 && (
              <StepTwo
                formData={formData}
                setFormData={setFormData}
                currentWeight={currentWeight}
                idealMin={idealMin}
                idealMax={idealMax}
                minDateStr={minDateStr}
                prediction={prediction}
                loadingAi={loadingAi}
              />
            )}
            {step === 3 && (
              <StepThree
                formData={formData}
                setFormData={setFormData}
                prediction={prediction}
                loadingAi={loadingAi}
              />
            )}
            {step === 4 && (
              <StepFour
                formData={formData}
                currentWeight={currentWeight}
                tdee={tdee}
                adjustedCalories={adjustedCalories}
                isCapped={isCapped}
                isUnrealistic={isUnrealistic}
                requiredDays={requiredDays}
                gender={gender}
                minCalories={minCalories}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Buttons */}
      {step > 0 && (
        <div className="px-6 pb-6 flex items-center justify-between gap-3 border-t border-border/40 pt-4">
          {step > 1 ? (
            <button
              onClick={goPrev}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
              Back
            </button>
          ) : (
            <button
              // If they have a goal, "Back" from Step 1 goes to Step 0 (Weight Log)
              onClick={() => {
                if (user?.fitnessGoal) {
                  setDir(-1);
                  setStep(0);
                } else {
                  onClose();
                }
              }}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              {user?.fitnessGoal ? (
                <>
                  <ChevronLeft size={16} /> Back
                </>
              ) : (
                "Cancel"
              )}
            </button>
          )}

          {step < TOTAL_STEPS ? (
            <Button
              onClick={goNext}
              className="ml-auto px-6"
              disabled={
                step === 2 &&
                formData.goalType !== "maintain_weight" &&
                !formData.deadline
              }
            >
              Continue
              <ChevronRight size={16} className="ml-1" />
            </Button>
          ) : (
            <Button
              onClick={handleConfirm}
              className="ml-auto px-6"
              isLoading={isPending}
              icon={<Target size={16} />}
              iconPlacement="right"
              disabled={isUnrealistic}
            >
              Confirm Goal
            </Button>
          )}
        </div>
      )}
    </Modal>
  );
}

/* ─── Step 0: Weight Log for Active Goal ────────────────── */
function StepZero({ currentWeight, onClose, onResetGoal }) {
  const [weight, setWeight] = useState(currentWeight || "");
  const { mutate: logWeight, isPending } = useLogWeight();

  const handleLogWeight = () => {
    if (!weight) return;
    logWeight(
      { weight: Number(weight) },
      {
        onSuccess: () => {
          customToast.success("Success", "Daily weight logged!");
          onClose(); // Close modal immediately after logging
        },
      },
    );
  };

  return (
    <div className="space-y-6 text-center py-4">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto text-primary mb-2">
        <Scale size={32} />
      </div>
      <div>
        <h3 className="text-lg font-bold text-foreground">
          Track Your Progress
        </h3>
        <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto mb-6">
          Log your weight today to keep your goal tracking accurate.
        </p>
      </div>

      <div className="max-w-xs mx-auto space-y-4">
        <InputGroup
          label="Today's Weight"
          type="number"
          placeholder="e.g. 75"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          icon={<Scale />}
        />
        <Button
          className="w-full font-bold"
          onClick={handleLogWeight}
          isLoading={isPending}
          disabled={!weight || Number(weight) <= 20 || Number(weight) >= 300}
        >
          Log Weight
        </Button>
      </div>

      <div className="pt-6 mt-6 border-t border-border/50">
        <p className="text-xs text-muted-foreground mb-3">
          Want to change your target?
        </p>
        <Button
          variant="outline"
          className="w-full text-xs h-9"
          onClick={onResetGoal}
        >
          Update Fitness Goal
        </Button>
      </div>
    </div>
  );
}

/* ─── Step 1: Goal Type ─────────────────────────────────── */
function StepOne({ formData, setFormData, prediction, loadingAi }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-foreground">
          What is your primary goal?
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Choose the direction that best describes your fitness objective.
        </p>
      </div>
      <div className="space-y-3">
        {GOAL_TYPES.map((g) => {
          const isActive = formData.goalType === g.id;
          const Icon = g.icon;
          return (
            <div
              key={g.id}
              onClick={() => setFormData((p) => ({ ...p, goalType: g.id }))}
              className={`cursor-pointer flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 ${
                isActive
                  ? `${g.border} ${g.activeBg} shadow-lg ${g.glow}`
                  : "border-border/50 hover:border-border hover:bg-secondary/20"
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  isActive ? g.bg : "bg-secondary/40"
                }`}
              >
                <Icon
                  size={22}
                  className={isActive ? g.color : "text-muted-foreground"}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`font-semibold text-sm ${
                    isActive ? g.color : "text-foreground"
                  }`}
                >
                  {g.label}
                </p>
                <p className="text-xs text-muted-foreground">{g.desc}</p>
              </div>
              {isActive && (
                <CheckCircle2 size={18} className={`shrink-0 ${g.color}`} />
              )}
            </div>
          );
        })}
      </div>
      <AIPredictionHint loading={loadingAi} text={prediction?.reasoningGoal} />
    </div>
  );
}

/* ─── Step 2: Target + Deadline ─────────────────────────── */
function StepTwo({
  formData,
  setFormData,
  currentWeight,
  idealMin,
  idealMax,
  minDateStr,
  prediction,
  loadingAi,
}) {
  const isMaintain = formData.goalType === "maintain_weight";
  const minW = Math.max(30, currentWeight - 40);
  const maxW = currentWeight + 40;

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-foreground">
          Set your target & deadline
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Define where you want to be and when.
        </p>
      </div>

      {/* Target Weight Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-foreground flex items-center gap-1.5">
            <Scale size={14} className="text-primary" />
            Target Weight
          </label>
          <span className="text-xl font-extrabold text-primary">
            {isMaintain ? currentWeight : formData.targetWeight}{" "}
            <span className="text-sm font-semibold text-muted-foreground">
              kg
            </span>
          </span>
        </div>

        {/* Ideal weight hint */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/30 px-3 py-2 rounded-lg">
          <Target size={12} className="text-primary shrink-0" />
          <span>
            Your ideal weight range:{" "}
            <span className="font-semibold text-primary">
              {idealMin}–{idealMax} kg
            </span>
          </span>
        </div>

        <input
          type="range"
          min={minW}
          max={maxW}
          step={0.5}
          value={isMaintain ? currentWeight : formData.targetWeight}
          disabled={isMaintain}
          onChange={(e) => {
            const newTarget = Number(e.target.value);
            const weightDiff = Math.abs(newTarget - currentWeight);
            const requiredDays = Math.ceil((weightDiff / 0.5) * 7);
            const d = new Date();
            d.setDate(d.getDate() + (requiredDays > 0 ? requiredDays : 7));

            setFormData((p) => ({
              ...p,
              targetWeight: newTarget,
              deadline: d.toISOString().split("T")[0],
            }));
          }}
          className="w-full h-2 rounded-full appearance-none cursor-pointer accent-primary disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{minW} kg</span>
          <span className="text-primary font-medium">
            Current: {currentWeight} kg
          </span>
          <span>{maxW} kg</span>
        </div>
      </div>

      {/* Date Picker */}
      {!isMaintain && (
        <DatePicker
          date={
            formData.deadline ? new Date(formData.deadline + "T00:00:00") : null
          }
          setDate={(newDate) => {
            if (newDate) {
              const offset = newDate.getTimezoneOffset();
              const adjustedDate = new Date(
                newDate.getTime() - offset * 60 * 1000,
              );
              setFormData((p) => ({
                ...p,
                deadline: adjustedDate.toISOString().split("T")[0],
              }));
            } else {
              setFormData((p) => ({ ...p, deadline: "" }));
            }
          }}
          placeholder="Select target date"
          position="bottom"
          label={
            <span className="flex items-center gap-1.5 font-semibold text-foreground text-sm mb-1">
              <Calendar size={14} className="text-primary" /> Target Date
            </span>
          }
          fromYear={new Date().getFullYear()}
          toYear={new Date().getFullYear() + 2}
          disabled={(date) => date < new Date().setHours(0, 0, 0, 0)}
        />
      )}
      <AIPredictionHint
        loading={loadingAi}
        text={prediction?.reasoningTarget}
      />
    </div>
  );
}

/* ─── Step 3: Weekly Pace ───────────────────────────────── */
function StepThree({ formData, setFormData, prediction, loadingAi }) {
  const isMaintain = formData.goalType === "maintain_weight";

  if (isMaintain) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-blue-500/15 flex items-center justify-center">
          <Scale size={32} className="text-blue-500" />
        </div>
        <div>
          <h3 className="font-bold text-foreground text-base">
            Maintenance Mode
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-xs">
            No weekly pace needed — your goal is to maintain your current
            weight. We&apos;ll set your daily calories to your TDEE.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-foreground">
          How fast do you want to progress?
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Slower pace = more sustainable. Max healthy limit is 1 kg/week.
        </p>
      </div>
      <div className="space-y-3">
        {PACE_OPTIONS.map((p) => {
          const isActive = formData.weeklyPace === p.val;
          const Icon = p.icon;
          return (
            <div
              key={p.val}
              onClick={() =>
                setFormData((prev) => ({ ...prev, weeklyPace: p.val }))
              }
              className={`cursor-pointer flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 ${
                isActive
                  ? `border-primary bg-primary/5 shadow-md shadow-primary/10`
                  : `border-border/50 hover:border-border hover:bg-secondary/20`
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  isActive ? "bg-primary text-primary-foreground" : p.bg
                }`}
              >
                <Icon size={20} className={isActive ? "" : p.color} />
              </div>
              <div className="flex-1">
                <p
                  className={`font-semibold text-sm ${isActive ? "text-primary" : "text-foreground"}`}
                >
                  {p.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {p.sublabel} — {p.desc}
                </p>
              </div>
              {isActive && (
                <CheckCircle2 size={18} className="shrink-0 text-primary" />
              )}
            </div>
          );
        })}
      </div>
      <AIPredictionHint loading={loadingAi} text={prediction?.reasoningPace} />
    </div>
  );
}

/* ─── Step 4: Smart Feedback ────────────────────────────── */
function StepFour({
  formData,
  currentWeight,
  tdee,
  adjustedCalories,
  isCapped,
  isUnrealistic,
  requiredDays,
  gender,
  minCalories,
}) {
  const goalLabel = GOAL_TYPES.find((g) => g.id === formData.goalType);
  const isLose = formData.goalType === "lose_weight";
  const isGain = formData.goalType === "gain_muscle";
  const calDiff = Math.abs(Math.round(tdee - adjustedCalories));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-foreground">
          Your personalized plan ✨
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          Based on your inputs, here&apos;s your daily calorie target.
        </p>
      </div>

      {/* Goal Summary Row */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border/40">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${goalLabel?.bg}`}
        >
          {goalLabel && (
            <goalLabel.icon size={20} className={goalLabel.color} />
          )}
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Goal</p>
          <p className="font-semibold text-sm text-foreground">
            {goalLabel?.label} — {currentWeight} kg → {formData.targetWeight} kg
          </p>
        </div>
      </div>

      {/* Unrealistic Warning */}
      {isUnrealistic && (
        <div className="flex gap-3 items-start bg-red-500/10 text-red-500 p-4 rounded-xl border border-red-500/20">
          <AlertTriangle size={18} className="shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold">Deadline is too aggressive</p>
            <p className="text-xs mt-0.5 opacity-80">
              At your selected pace, you need at least{" "}
              <span className="font-bold">{requiredDays} days</span> to reach
              your target. Please extend your deadline or increase your pace.
            </p>
          </div>
        </div>
      )}

      {/* Calorie Budget */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-linear-to-r from-primary/30 to-purple-500/30 rounded-2xl blur-md opacity-60 group-hover:opacity-100 transition duration-500" />
        <div className="relative bg-background border border-primary/20 rounded-xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-primary">
            <Flame size={22} className="drop-shadow-sm" />
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Daily Calorie Budget
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                TDEE {Math.round(tdee)} kcal {isLose && `− ${calDiff}`}
                {isGain && `+ ${calDiff}`}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="font-extrabold text-primary text-3xl">
              {adjustedCalories}
            </span>
            <span className="text-sm font-semibold text-muted-foreground ml-1">
              kcal
            </span>
          </div>
        </div>
      </div>

      {/* Capped Warning */}
      {isCapped && (
        <div className="flex gap-3 items-start bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 p-3 rounded-xl border border-yellow-500/20">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed">
            Calories capped at safe minimum ({minCalories} kcal/day) to protect
            your metabolism.
          </p>
        </div>
      )}
    </div>
  );
}
