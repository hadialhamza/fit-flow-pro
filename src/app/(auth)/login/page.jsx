import Link from "next/link";
import LoginForm from "@/components/modules/auth/LoginForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";

export const metadata = {
  title: "Login",
  description: "Sign in to your FitFlow Pro account",
};

export default function LoginPage() {
  return (
    <Card className="w-full shadow-2xl border-border/50 bg-background/80 backdrop-blur-xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-heading font-bold">
          Welcome back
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
  );
}
