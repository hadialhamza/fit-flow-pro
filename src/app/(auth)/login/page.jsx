import Link from "next/link";
import LoginForm from "./_components/LoginForm";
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

const loginContent = {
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
};

export const metadata = {
  title: "Login",
  description: "Sign in to your FitFlow Pro account",
};

export default function LoginPage() {
  return (
    <>
      {/* Left Section - Dynamic Content */}
      <div className="hidden md:flex w-full max-w-md">
        <AuthPageTransition direction="x" distance={50}>
          <AuthHero {...loginContent} />
        </AuthPageTransition>
      </div>

      {/* Right Section */}
      <div className="w-full max-w-md">
        <AuthPageTransition direction="x" distance={-50}>
          <Card hoverEffect={false}>
            <CardHeader className="space-y-1 text-center">
              <CardTitle className="text-3xl text-primary font-heading font-bold">
                Sign In
              </CardTitle>
              <CardDescription className="text-sm">
                Enter your email to sign in to your account
              </CardDescription>
            </CardHeader>

            <CardContent>
              <LoginForm />
            </CardContent>

            <CardFooter className="flex justify-center border-t border-border/50 pt-6">
              <p className="text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  Sign up
                </Link>
              </p>
            </CardFooter>
          </Card>
        </AuthPageTransition>
      </div>
    </>
  );
}
