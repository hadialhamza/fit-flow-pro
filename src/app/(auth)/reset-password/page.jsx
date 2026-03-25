import React from "react";
import Link from "next/link";
import ResetPasswordForm from "./_components/ResetPasswordForm";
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

const resetPasswordContent = {
  title: (
    <>
      Secure <span className="text-primary">Update.</span>
    </>
  ),
  subtitle:
    "Re-establishing secure access parameters. Please define your new encryption key below.",
  benefits: [
    "Multi-factor encryption standards",
    "Restores full biometric database access",
    "Secures your transformation history",
  ],
};

export const metadata = {
  title: "Set New Password | FitFlow Pro",
  description: "Set a new password for your FitFlow Pro account.",
};

export default function ResetPasswordPage() {
  return (
    <>
      <div className="hidden md:flex w-full max-w-md">
        <AuthPageTransition direction="x" distance={50}>
          <AuthHero {...resetPasswordContent} />
        </AuthPageTransition>
      </div>

      <div className="w-full max-w-md">
        <AuthPageTransition direction="x" distance={-50}>
          <Card
            className="w-full max-w-md mx-auto border-border bg-background"
            hoverEffect={false}
          >
            <CardHeader className="space-y-3 text-center">
              <CardTitle className="text-3xl text-primary">
                Set New Password
              </CardTitle>
              <CardDescription className="text-sm">
                Please enter your secure new password.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <React.Suspense
                fallback={
                  <div className="h-62.5 w-full flex items-center justify-center animate-pulse bg-secondary/20 rounded-lg"></div>
                }
              >
                <ResetPasswordForm />
              </React.Suspense>
            </CardContent>

            <CardFooter className="flex justify-center border-t border-border/50 pt-6">
              <p className="text-sm text-muted-foreground">
                Remembered your password?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  Log in here
                </Link>
              </p>
            </CardFooter>
          </Card>
        </AuthPageTransition>
      </div>
    </>
  );
}
