import Link from "next/link";
import RegisterForm from "@/components/modules/auth/RegisterForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";

export const metadata = {
  title: "Register",
  description: "Create your FitFlow Pro account",
};

export default function RegisterPage() {
  return (
    <Card className="w-full shadow-2xl border-border/50 bg-background/80 backdrop-blur-xl">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-3xl font-heading font-bold">
          Create an account
        </CardTitle>
        <CardDescription className="text-sm">
          Enter your details below to create your account and get started
        </CardDescription>
      </CardHeader>

      <CardContent>
        <RegisterForm />
      </CardContent>

      <CardFooter className="flex justify-center border-t border-border/50 pt-6">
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
  );
}
