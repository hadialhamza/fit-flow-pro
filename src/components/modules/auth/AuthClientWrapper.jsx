"use client";

import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card, CardContent } from "@/components/ui/Card";

const contentMap = {
  "/login": {
    title: (
      <>
        Welcome <span className="text-primary">Back.</span>
      </>
    ),
    subtitle:
      "Resume your progress and stay on top of your fitness goals. Your personalized dashboard is waiting.",
    benefits: [
      "Access personalized insights & analytics",
      "Track your daily metrics seamlessly",
      "Connect with trainers and the community",
    ],
  },
  "/register": {
    title: (
      <>
        Level Up Your <span className="text-primary"> Fitness Journey</span>{" "}
        Today.
      </>
    ),
    subtitle:
      "Join the ultimate health ecosystem designed to transform your performance and help you crush your goals.",
    benefits: [
      "Intelligent workout tracking & analytics",
      "Personalized, data-driven nutrition plans",
      "Real-time recovery & habit monitoring",
    ],
  },
  "/onboarding": {
    title: (
      <>
        Build your <span className="text-primary">Perfect Plan.</span>
      </>
    ),
    subtitle:
      "We need a few details to calculate your BMI, BMR, and total calorie needs. This data helps us tailor your fitness routines accurately.",
    benefits: [
      "Precision calculations (Mifflin-St Jeor)",
      "Personalized baseline for your goals",
      "100% Secure Health Data Privacy",
    ],
  },
  "/forgot-password": {
    title: (
      <>
        Forgot Your <span className="text-primary">Password?</span>
      </>
    ),
    subtitle:
      "Don't worry, it happens to the best of us! Enter your email address to get back into your account.",
    benefits: [
      "Quick and secure password recovery",
      "Get back to tracking your fitness",
      "24/7 account protection and support",
    ],
  },
  "/reset-password": {
    title: (
      <>
        Set a New <span className="text-primary">Password.</span>
      </>
    ),
    subtitle:
      "Almost there! Pick a strong password to secure your FitFlow Pro account and resume your journey.",
    benefits: [
      "Secure minimum requirement standards",
      "Instant access upon resetting",
      "Your health data remains protected",
    ],
  },
};

export default function AuthClientWrapper({ children }) {
  const pathname = usePathname();

  // Fallback to register content if path doesn't match perfectly
  const currentContent = contentMap[pathname] || contentMap["/register"];

  return (
    <div className="flex-1 w-full bg-background text-foreground overflow-hidden flex justify-center items-center gap-14">
      {/* Left Section - Dynamic Content */}
      <div className="hidden md:flex w-full max-w-md">
        {/* Content with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname + "-left"}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Card hoverEffect={false}>
              <CardContent className="py-7">
                <SectionTitle
                  align="center"
                  title={currentContent.title}
                  subtitle={currentContent.subtitle}
                  className="mb-8"
                  titleClassName="text-3xl xl:text-4xl leading-tight"
                />

                <div className="space-y-4 w-full flex flex-col items-center">
                  {currentContent.benefits.map((benefit, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-center gap-3 w-full text-center"
                    >
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-sm font-medium text-foreground leading-relaxed">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="hidden lg:block mt-10 bg-background/60 border border-border p-5 rounded-2xl w-full text-center">
                  <p className="italic text-muted-foreground mb-4 text-sm">
                    &quot;FitFlow Pro completely transformed how I track my
                    workouts. The insights are incredible.&quot;
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">
                      JS
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        John Smith
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Section */}
      <div className="w-full max-w-md">
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname + "-right"}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
