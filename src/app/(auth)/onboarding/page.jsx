import OnboardingForm from "./_components/OnboardingForm";
import AuthPageTransition from "../_components/AuthPageTransition";
import AuthHero from "../_components/AuthHero";

export const metadata = {
  title: "Onboarding - FitFlow Pro",
  description:
    "Set your health goals and metrics to personalize your experience.",
};

const onboardingContent = {
  title: (
    <>
      Personalize Your <span className="text-primary">Experience.</span>
    </>
  ),
  subtitle:
    "Tell us a bit about yourself so we can tailor the FitFlow Pro experience to your unique fitness needs.",
  benefits: [
    "Customized workout recommendations",
    "More accurate calorie & nutrition tracking",
    "Personalized goal monitoring",
  ],
};

export default function OnboardingPage() {
  return (
    <>
      {/* Left Section - Dynamic Content */}
      <div className="hidden md:flex w-full max-w-md">
        <AuthPageTransition direction="x" distance={50}>
          <AuthHero {...onboardingContent} />
        </AuthPageTransition>
      </div>

      {/* Right Section */}
      <div className="w-full max-w-lg">
        <AuthPageTransition direction="x" distance={-50}>
          <OnboardingForm />
        </AuthPageTransition>
      </div>
    </>
  );
}
