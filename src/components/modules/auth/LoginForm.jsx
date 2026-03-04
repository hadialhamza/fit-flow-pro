"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { customToast } from "@/components/ui/customToast";

import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { useLogin } from "@/hooks/useAuth";

const LoginForm = () => {
  const router = useRouter();
  const { mutateAsync: loginMutation, isPending: isLoading } = useLogin();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const user = await loginMutation({
        email: formData.email,
        password: formData.password,
      });

      customToast.success(
        "Login successful!",
        "Welcome to FitFlow Pro. Let's start!",
      );

      // If user profile is not complete, redirect to onboarding
      if (!user?.isProfileComplete) {
        router.push("/onboarding");
        return;
      }

      // Redirect based on role if profile is complete
      if (user?.role === "admin") {
        router.push("/admin-dashboard");
      } else if (user?.role === "trainer") {
        router.push("/trainer-dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      // Error mapped from axios instance logic or backend message
      customToast.error(
        "Sign in failed",
        error?.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Email Input */}
      <InputGroup
        label="Email"
        name="email"
        type="email"
        placeholder="name@example.com"
        icon={Mail}
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        disabled={isLoading}
      />

      {/* Password Input */}
      <div className="space-y-1">
        <InputGroup
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          icon={Lock}
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          disabled={isLoading}
        />
        <div className="flex justify-end">
          <Link
            href={`/forgot-password${formData.email ? `?email=${encodeURIComponent(formData.email)}` : ""}`}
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

      {/* Social Login Separator */}
      <div className="relative my-6">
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
          className="w-full"
          disabled={isLoading}
          onClick={() =>
            customToast.info("Coming Soon", "Google login coming soon!")
          }
        >
          Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={isLoading}
          onClick={() =>
            customToast.info("Coming Soon", "GitHub login coming soon!")
          }
        >
          GitHub
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
