import Logo from "@/components/ui/Logo";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Auth",
  description: "Login or create your FitFlow Pro account",
};

export default function AuthLayout({ children }) {
  const benefits = [
    "Intelligent workout tracking & analytics",
    "Personalized, data-driven nutrition plans",
    "Real-time recovery & habit monitoring",
  ];

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Left Panel - Hidden on mobile, takes 50% on desktop */}
      <div className="hidden lg:flex w-1/2 bg-secondary/30 flex-col justify-between p-12 relative border-r border-border">
        {/* Background glow effects */}
        <div className="absolute top-[-10%] left-[-10%] w-125 h-125 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 rounded-full bg-accent/20 blur-[120px]" />

        {/* Top brand logo */}
        <div className="relative z-10 isolate">
          <Logo variant="full" />
        </div>

        {/* Center content */}
        <div className="relative z-10 max-w-md isolate">
          <h1 className="text-4xl xl:text-5xl font-bold font-heading leadingTight mb-6">
            Level Up Your <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent">
              Fitness Journey
            </span>
            <br />
            Today.
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Join the ultimate health ecosystem designed to transform your
            performance and help you crush your goals.
          </p>

          <div className="space-y-4">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm font-medium text-foreground">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom review card */}
        <div className="relative z-10 mt-auto bg-background/50 border border-border/50 backdrop-blur-md p-6 rounded-2xl max-w-lg isolate">
          <p className="italic text-muted-foreground mb-4">
            "FitFlow Pro completely transformed how I track my workouts. The
            insights are incredible and the app is simply gorgeous."
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-linear-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
              JS
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">John Smith</p>
              <p className="text-xs text-muted-foreground">Pro Athlete</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - The Auth Form */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 relative bg-background isolate">
        {/* Mobile Logo */}
        <div className="absolute top-8 left-6 sm:left-12 lg:hidden">
          <Logo variant="full" />
        </div>

        {/* Back to Home Link */}
        <Link
          href="/"
          className="absolute top-8 right-6 sm:right-12 flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to Home</span>
        </Link>

        {/* Background glow for right panel */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-primary/5 blur-[150px] -z-10" />

        <div className="w-full max-w-105">{children}</div>
      </div>
    </div>
  );
}
