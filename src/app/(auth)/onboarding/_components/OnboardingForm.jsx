"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import { customToast } from "@/components/ui/customToast";
import { useUpdateMetrics, useUser } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";
import OnboardingCompletionModal from "./OnboardingCompletionModal";
import WelcomeStep from "./WelcomeStep";
import BasicInfoStep from "./BasicInfoStep";
import BodyMetricsStep from "./BodyMetricsStep";
import ActivityLevelStep from "./ActivityLevelStep";

// Import step components

export default function OnboardingForm() {
  const router = useRouter();
  const { data: user, isLoading: isUserLoading } = useUser();
  const { mutate: updateMetrics, isPending } = useUpdateMetrics();

  const [step, setStep] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [calculatedMetrics, setCalculatedMetrics] = useState(null);

  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    activityLevel: "",
  });

  useEffect(() => {
    if (!isUserLoading) {
      if (!user) {
        router.push("/login");
      } else if (user.isProfileComplete && !showModal) {
        router.push("/dashboard");
      }
    }
  }, [user, isUserLoading, router, showModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (step === 0) {
      setStep(1);
      return;
    }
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
      onSuccess: (data) => {
        customToast.success(
          "Profile Updated!",
          "We have calculated your metrics.",
        );

        // Update the cookie so proxy.js allows navigation to /dashboard
        const secureFlag = window.location.protocol === "https:" ? "Secure;" : "";
        document.cookie = `is_profile_complete=true; path=/; max-age=604800; SameSite=Lax; ${secureFlag}`;

        if (data && data.calculatedMetrics) {
          setCalculatedMetrics(data.calculatedMetrics);
          setShowModal(true);
        } else {
          window.location.href = "/dashboard";
        }
      },
      onError: (error) => {
        customToast.error(
          "Save Failed",
          error.response?.data?.message || "Failed to save profile.",
        );
      },
    });
  };

  if (isUserLoading || !user || (user.isProfileComplete && !showModal)) {
    return (
      <div className="min-h-100 flex items-center justify-center border border-border/10 rounded-xl" />
    );
  }

  return (
    <>
      <Card className="w-full border-border bg-background" hoverEffect={false}>
        <CardHeader className="text-center space-y-2 pb-6">
          <CardTitle className="text-3xl font-heading font-bold text-primary">
            {step === 0 ? "Welcome to FitFlow Pro" : "Let's Personalize It"}
          </CardTitle>
          <CardDescription className="text-base">
            {step === 0
              ? "Your journey to a healthier you starts here."
              : `Step ${step} of 3: ${
                  step === 1
                    ? "Basic Information"
                    : step === 2
                      ? "Body Metrics"
                      : "Daily Activity Level"
                }`}
          </CardDescription>

          {/* Global Progress Bar */}
          <div
            className={`w-full h-2 bg-secondary rounded-full mt-4 overflow-hidden relative transition-opacity duration-300 ${
              step === 0 ? "opacity-0" : "opacity-100"
            }`}
          >
            <motion.div
              className="absolute top-0 left-0 h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${(step / 3) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </CardHeader>

        <CardContent className="min-h-80 relative px-8 z-10">
          <AnimatePresence mode="wait">
            {step === 0 && <WelcomeStep />}
            {step === 1 && (
              <BasicInfoStep
                formData={formData}
                handleChange={handleChange}
                setFormData={setFormData}
              />
            )}
            {step === 2 && (
              <BodyMetricsStep
                formData={formData}
                handleChange={handleChange}
                setFormData={setFormData}
              />
            )}
            {step === 3 && (
              <ActivityLevelStep
                formData={formData}
                setFormData={setFormData}
              />
            )}
          </AnimatePresence>
        </CardContent>

        <CardFooter
          className={`border-t border-border px-8 pt-6 relative z-0 ${
            step === 0 ? "flex flex-col" : "flex items-center justify-between"
          }`}
        >
          {step === 0 ? (
            <Button
              onClick={handleNext}
              className="w-full"
              icon={<ArrowRight />}
              iconPlacement="right"
            >
              Let&apos;s Start
            </Button>
          ) : (
            <>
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
            </>
          )}
        </CardFooter>
      </Card>

      {/* Completion Modal */}
      <OnboardingCompletionModal
        isOpen={showModal}
        metrics={calculatedMetrics}
        onContinue={() => {
          window.location.href = "/dashboard";
        }}
      />
    </>
  );
}
