import Link from "next/link";
import RegisterForm from "./_components/RegisterForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";
import AuthHero from "../_components/AuthHero";
import AuthPageTransition from "../_components/AuthPageTransition";

const registerContent = {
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
};

export const metadata = {
  title: "Register",
  description: "Create your FitFlow Pro account",
};

export default function RegisterPage() {
  return (
    <>
      {/* Left Section - Dynamic Content */}
      <div className="hidden md:flex w-full max-w-md">
        <AuthPageTransition direction="x" distance={50}>
          <AuthHero {...registerContent} />
        </AuthPageTransition>
      </div>

      {/* Right Section */}
      <div className="w-full max-w-md">
        <AuthPageTransition direction="x" distance={-50}>
          <Card hoverEffect={false}>
            <CardHeader className="space-y-1 text-center">
              <CardTitle className="text-3xl text-primary">
                Create an account
              </CardTitle>
              <CardDescription className="text-sm">
                Enter your details below to create your account and get started
              </CardDescription>
            </CardHeader>

            <CardContent>
              <RegisterForm />
            </CardContent>

            <CardFooter className="flex justify-center border-t border-border pt-2">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  Sign in
                </Link>
              </p>
            </CardFooter>
          </Card>
        </AuthPageTransition>
      </div>
    </>
  );
}
