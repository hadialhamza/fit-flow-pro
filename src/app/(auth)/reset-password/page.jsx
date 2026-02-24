import React from "react";
import Link from "next/link";
import ResetPasswordForm from "@/components/modules/auth/ResetPasswordForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";

export const metadata = {
  title: "Set New Password | FitFlow Pro",
  description: "Set a new password for your FitFlow Pro account.",
};

export default function ResetPasswordPage() {
  return (
    <Card className="w-full shadow-2xl border-border/50 bg-background/80 backdrop-blur-xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-heading font-bold">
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
  );
}
