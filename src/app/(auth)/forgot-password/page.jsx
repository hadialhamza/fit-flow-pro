import React from "react";
import Link from "next/link";
import ForgotPasswordForm from "@/components/modules/auth/ForgotPasswordForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";

export const metadata = {
  title: "Forgot Password | FitFlow Pro",
  description: "Reset your FitFlow Pro account password.",
};

export default function ForgotPasswordPage() {
  return (
    <Card className="w-full shadow-2xl border-border/50 bg-background/80 backdrop-blur-xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-heading font-bold">
          Reset Password
        </CardTitle>
        <CardDescription className="text-sm">
          Don't worry, it happens to the best of us.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <React.Suspense
          fallback={
            <div className="h-50 w-full flex items-center justify-center animate-pulse bg-secondary/20 rounded-lg"></div>
          }
        >
          <ForgotPasswordForm />
        </React.Suspense>
      </CardContent>

      <CardFooter className="flex justify-center border-t border-border/50 pt-6">
        <p className="text-sm text-muted-foreground">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Log in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
