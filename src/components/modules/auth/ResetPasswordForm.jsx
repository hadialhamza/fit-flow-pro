"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import { customToast } from "@/components/ui/customToast";
import { motion } from "motion/react";

import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { useResetPassword } from "@/hooks/useAuth";

const ResetPasswordForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const { mutateAsync: resetPasswordMutation, isPending: isLoading } =
    useResetPassword();

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!token) {
      customToast.error("Invalid Token", "Invalid or missing reset token.");
      return false;
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await resetPasswordMutation({ token, newPassword: formData.password });
      setIsSuccess(true);
      customToast.success("Password Reset!", "Your password has been updated.");

      setTimeout(() => {
        router.push("/login");
      }, 3000);
    } catch (error) {
      customToast.error(
        "Reset Failed",
        error?.response?.data?.message ||
          "Failed to reset password. Please try again.",
      );
    }
  };

  if (!token) {
    return (
      <div className="text-center space-y-4 py-4">
        <p className="text-red-500 font-medium">
          Invalid or missing reset link.
        </p>
        <p className="text-sm text-muted-foreground">
          Please request a new password reset link.
        </p>
        <Link href="/forgot-password">
          <Button variant="outline" className="mt-4 w-full">
            Go to Forgot Password
          </Button>
        </Link>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6 py-6"
      >
        <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-foreground">
          Password Reset Successfully
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed px-4">
          Your account password has been updated securely. You will be
          redirected to the login page momentarily.
        </p>
        <div className="pt-4">
          <Link href="/login">
            <Button variant="primary" className="w-full">
              Go to Login
            </Button>
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1 mb-4 text-center">
        <p className="text-sm text-muted-foreground">
          Enter your new password below. Make sure it have at least 6 characters
          long.
        </p>
      </div>

      <InputGroup
        label="New Password"
        name="password"
        type="password"
        placeholder="••••••••"
        icon={Lock}
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        disabled={isLoading}
      />

      <InputGroup
        label="Confirm New Password"
        name="confirmPassword"
        type="password"
        placeholder="••••••••"
        icon={Lock}
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        disabled={isLoading}
      />

      <Button
        type="submit"
        variant="primary"
        className="w-full mt-4"
        size="md"
        isLoading={isLoading}
        icon={!isLoading ? ArrowRight : undefined}
        iconPlacement="right"
      >
        Update Password
      </Button>
    </form>
  );
};

export default ResetPasswordForm;
