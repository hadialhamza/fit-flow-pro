"use client";

import React from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import { customToast } from "@/components/ui/customToast";

import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { useRegister, useGoogleLogin } from "@/hooks/useAuth";
import { useGoogleLogin as useGoogleAuth } from "@react-oauth/google";

const RegisterForm = () => {
  const router = useRouter();
  const { mutateAsync: registerMutation, isPending: isLoading } = useRegister();
  const { mutateAsync: googleLoginMutation, isPending: isGoogleLoading } = useGoogleLogin();

  const handleGoogleLogin = useGoogleAuth({
    onSuccess: async (tokenResponse) => {
      try {
        const user = await googleLoginMutation(tokenResponse.credential || tokenResponse.access_token);
        customToast.success("Registration successful!", "Welcome to FitFlow Pro!");
        // Since Google login also authenticates, we should redirect
        const secureFlag = window.location.protocol === "https:" ? "Secure;" : "";
        document.cookie = `is_authenticated=true; path=/; max-age=604800; SameSite=Lax; ${secureFlag}`;
        document.cookie = `user_role=${user?.role || "user"}; path=/; max-age=604800; SameSite=Lax; ${secureFlag}`;
        document.cookie = `is_profile_complete=${Boolean(user?.isProfileComplete)}; path=/; max-age=604800; SameSite=Lax; ${secureFlag}`;

        if (!user?.isProfileComplete) {
          window.location.href = "/onboarding";
        } else {
          window.location.href = "/dashboard";
        }
      } catch (error) {
        customToast.error("Google login failed", error?.response?.data?.message || "Please try again.");
      }
    },
    onError: () => {
      customToast.error("Google login failed", "An error occurred with Google Sign-In.");
    }
  });

  const { register, handleSubmit, getValues, formState: { errors } } = useForm({
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "", agreeTerms: false }
  });

  const onSubmit = async (data) => {
    try {
      await registerMutation({
        name: data.fullName,
        email: data.email,
        password: data.password,
        role: "user", // Default to normal user.
      });

      customToast.success("Account Created!", "Please login to continue.");
      router.push("/login"); // After registration, redirect to login
    } catch (error) {
      customToast.error(
        "Registration Failed",
        error?.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      {/* Full Name */}
      <InputGroup
        label="Full Name"
        type="text"
        placeholder="Your Full Name"
        icon={User}
        {...register("fullName", { required: "Full Name is required" })}
        error={errors.fullName?.message}
        disabled={isLoading}
      />

      {/* Email */}
      <InputGroup
        label="Email"
        type="email"
        placeholder="Your email address"
        icon={Mail}
        {...register("email", { 
          required: "Email is required",
          pattern: { value: /\S+@\S+\.\S+/, message: "Email is invalid" }
        })}
        error={errors.email?.message}
        disabled={isLoading}
      />

      {/* Password */}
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

      {/* Confirm Password */}
      <InputGroup
        label="Confirm Password"
        type="password"
        placeholder="••••••••"
        icon={Lock}
        {...register("confirmPassword", { 
          validate: (val) => val === getValues("password") || "Passwords do not match" 
        })}
        error={errors.confirmPassword?.message}
        disabled={isLoading}
      />

      {/* Terms & Conditions Checkbox */}
      <div className="flex items-center space-x-2 my-4">
        <input
          type="checkbox"
          id="terms"
          {...register("agreeTerms", { required: "You must agree to the Terms of Service." })}
          className="h-4 w-4 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
        />
        <label
          htmlFor="terms"
          className="text-sm text-muted-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer select-none"
        >
          I agree to the{" "}
          <Link href="/terms" className="underline hover:text-primary">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-primary">
            Privacy Policy
          </Link>
          .
        </label>
      </div>
      {errors.agreeTerms && <p className="text-xs text-red-500 font-medium pl-6">{errors.agreeTerms.message}</p>}

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full"
        isLoading={isLoading}
        icon={!isLoading ? ArrowRight : undefined}
      >
        Create Account
      </Button>

      {/* Social Divider */}
      <div className="relative my-2">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or register with
          </span>
        </div>
      </div>

      {/* Social Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() => handleGoogleLogin()}
          isLoading={isGoogleLoading}
          disabled={isLoading || isGoogleLoading}
        >
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={() =>
            customToast.info("Coming Soon", "GitHub registration coming soon!")
          }
          disabled={isLoading}
        >
          GitHub
        </Button>
      </div>
    </form>
  );
};

export default RegisterForm;
