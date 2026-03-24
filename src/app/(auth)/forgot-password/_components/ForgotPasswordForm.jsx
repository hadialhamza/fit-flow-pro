"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, ArrowRight, ArrowLeft } from "lucide-react";
import { customToast } from "@/components/ui/customToast";
import { motion } from "motion/react";

import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { useForgotPassword } from "@/hooks/useAuth";

const ForgotPasswordForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { mutateAsync: forgotPasswordMutation, isPending: isLoading } =
    useForgotPassword();

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { email: searchParams.get("email") || "" }
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    try {
      await forgotPasswordMutation(data.email);
      setIsSuccess(true);
      customToast.success(
        "Email Sent!",
        "Password reset link sent to your email.",
      );
      setTimeout(() => {
        router.push("/login");
      }, 8000);
    } catch (error) {
      customToast.error(
        "Failed to Send",
        error?.response?.data?.message ||
          "Failed to send reset link. Try again.",
      );
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center space-y-6 py-6"
      >
        <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
          <Mail className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-foreground">Check your email</h3>
        <p className="text-muted-foreground text-sm leading-relaxed px-4">
          We have sent a password reset link to <br />
          <span className="font-semibold text-foreground">{email}</span>.
          <br />
          Please check your inbox and spam folder.
        </p>
        <div className="pt-4">
          <Link href="/login">
            <Button
              variant="outline"
              className="w-full"
              icon={ArrowLeft}
              iconPlacement="left"
            >
              Back to Login
            </Button>
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-1 mb-2">
        <p className="text-sm text-muted-foreground mb-6 text-center">
          Enter the email address associated with your account and we will send
          you a link to reset your password.
        </p>
      </div>

      <InputGroup
        label="Email address"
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

      <Button
        type="submit"
        variant="primary"
        className="w-full mt-4"
        size="md"
        isLoading={isLoading}
        icon={!isLoading ? ArrowRight : undefined}
        iconPlacement="right"
      >
        Send Reset Link
      </Button>

      <div className="text-center mt-6">
        <Link
          href="/login"
          className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to login
        </Link>
      </div>
    </form>
  );
};

export default ForgotPasswordForm;
