import OnboardingForm from "./_components/OnboardingForm";
import AuthPageTransition from "../_components/AuthPageTransition";

export const metadata = {
  title: "Onboarding - FitFlow Pro",
  description:
    "Set your health goals and metrics to personalize your experience.",
};

export default function OnboardingPage() {
  return (
    <AuthPageTransition direction="y" distance={30}>
      <OnboardingForm />
    </AuthPageTransition>
  );
}
