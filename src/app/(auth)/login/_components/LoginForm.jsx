"use client";

import React from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight, User, ShieldCheck, Zap } from "lucide-react";
import { customToast } from "@/components/ui/customToast";

import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { useLogin, useGoogleLogin } from "@/hooks/useAuth";
import { useGoogleLogin as useGoogleAuth } from "@react-oauth/google";

const LoginForm = () => {
  const router = useRouter();
  const { mutateAsync: loginMutation, isPending: isLoading } = useLogin();
  const { mutateAsync: googleLoginMutation, isPending: isGoogleLoading } = useGoogleLogin();

  const handleGoogleLogin = useGoogleAuth({
    onSuccess: async (tokenResponse) => {
      try {
        const user = await googleLoginMutation(tokenResponse.credential || tokenResponse.access_token);
        customToast.success("Login successful!", "Welcome back via Google!");
        setUserToRedirect(user);
      } catch (error) {
        customToast.error("Google login failed", error?.response?.data?.message || "Please try again.");
      }
    },
    onError: () => {
      customToast.error("Google login failed", "An error occurred with Google Sign-In.");
    }
  });

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: { email: "", password: "" }
  });

  const [userToRedirect, setUserToRedirect] = React.useState(null);

  React.useEffect(() => {
    if (userToRedirect) {
      const secureFlag = window.location.protocol === "https:" ? "Secure;" : "";
      document.cookie = `is_authenticated=true; path=/; max-age=604800; SameSite=Lax; ${secureFlag}`;
      document.cookie = `user_role=${userToRedirect?.role || "user"}; path=/; max-age=604800; SameSite=Lax; ${secureFlag}`;
      document.cookie = `is_profile_complete=${Boolean(userToRedirect?.isProfileComplete)}; path=/; max-age=604800; SameSite=Lax; ${secureFlag}`;

      // If user profile is not complete, redirect to onboarding
      if (!userToRedirect?.isProfileComplete) {
        window.location.href = "/onboarding";
        return;
      }

      // Redirect based on role if profile is complete
      if (userToRedirect?.role === "admin") {
        window.location.href = "/dashboard/admin";
      } else if (userToRedirect?.role === "trainer") {
        window.location.href = "/dashboard/trainer";
      } else {
        window.location.href = "/dashboard";
      }
    }
  }, [userToRedirect, router]);

  const onSubmit = async (data) => {
    try {
      const user = await loginMutation({
        email: data.email,
        password: data.password,
      });

      customToast.success(
        "Login successful!",
        "Welcome to FitFlow Pro. Let's start!",
      );

      // Trigger the side effect for cookies and redirection
      setUserToRedirect(user);
    } catch (error) {
      // Error mapped from axios instance logic or backend message
      customToast.error(
        "Sign in failed",
        error?.response?.data?.message ||
        "Something went wrong. Please try again.",
      );
    }
  };

  const fillDemo = (email, password) => {
    setValue("email", email, { shouldValidate: true });
    setValue("password", password, { shouldValidate: true });
    customToast.info("Credentials filled", "Now click Sign In to continue.");
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email Input */}
        <InputGroup
          label="Email"
          type="email"
          placeholder="name@example.com"
          icon={Mail}
          {...register("email", { 
            required: "Email is required",
            pattern: { value: /\S+@\S+\.\S+/, message: "Email is invalid" }
          })}
          error={errors.email?.message}
          disabled={isLoading}
        />

        {/* Password Input */}
        <div className="space-y-1">
          <InputGroup
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={Lock}
            {...register("password", { 
              required: "Password is required",
              minLength: { value: 6, message: "Password must be at least 6 characters" }
            })}
            error={errors.password?.message}
            disabled={isLoading}
          />
          <div className="flex justify-end">
            <Link
              href={`/forgot-password`}
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          className="w-full mt-2"
          isLoading={isLoading}
          icon={!isLoading ? ArrowRight : undefined}
          iconPlacement="right"
        >
          Sign In
        </Button>
      </form>

      {/* Demo Credentials Section */}
      <div className="space-y-3 pt-2">
        <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest text-muted-foreground">
          <span className="bg-background px-2">Quick Demo Access</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Button
            type="button"
            variant="outline"
            className="flex flex-col h-auto py-2 gap-1 rounded-xl hover:bg-primary/5 hover:border-primary/30 transition-all border-dashed"
            onClick={() => fillDemo("user@fitflowpro.com", "Abc@123")}
          >
            <User className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-black uppercase tracking-tighter">User</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="flex flex-col h-auto py-2 gap-1 rounded-xl hover:bg-emerald-500/5 hover:border-emerald-500/30 transition-all border-dashed"
            onClick={() => fillDemo("trainer@fitflowpro.com", "Trainer123@")}
          >
            <Zap className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-tighter">Trainer</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="flex flex-col h-auto py-2 gap-1 rounded-xl hover:bg-orange-500/5 hover:border-orange-500/30 transition-all border-dashed"
            onClick={() => fillDemo("admin@fitflowpro.com", "Admin123@")}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-[10px] font-black uppercase tracking-tighter">Admin</span>
          </Button>
        </div>
      </div>

      {/* Social Login Separator */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>

      {/* Social Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Button
          type="button"
          variant="outline"
          className="w-full rounded-xl"
          disabled={isLoading || isGoogleLoading}
          isLoading={isGoogleLoading}
          onClick={() => handleGoogleLogin()}
        >
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full rounded-xl"
          disabled={isLoading}
          onClick={() =>
            customToast.info("Coming Soon", "GitHub login coming soon!")
          }
        >
          GitHub
        </Button>
      </div>
    </div>
  );
};

export default LoginForm;

