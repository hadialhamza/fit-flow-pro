"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import { customToast } from "@/components/ui/customToast";

import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { useRegister } from "@/hooks/useAuth";

const RegisterForm = () => {
  const router = useRouter();
  const { mutateAsync: registerMutation, isPending: isLoading } = useRegister();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: val }));

    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Set field errors first, then check terms
    setErrors(newErrors);

    if (!formData.agreeTerms) {
      customToast.error(
        "Terms Required",
        "You must agree to the Terms of Service.",
      );
      return false;
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await registerMutation({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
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
    <form onSubmit={handleSubmit} className="space-y-2">
      {/* Full Name */}
      <InputGroup
        label="Full Name"
        name="fullName"
        type="text"
        placeholder="Your Full Name"
        icon={User}
        value={formData.fullName}
        onChange={handleChange}
        error={errors.fullName}
        disabled={isLoading}
      />

      {/* Email */}
      <InputGroup
        label="Email"
        name="email"
        type="email"
        placeholder="Your email address"
        icon={Mail}
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        disabled={isLoading}
      />

      {/* Password */}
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

      {/* Confirm Password */}
      <InputGroup
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        placeholder="••••••••"
        icon={Lock}
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        disabled={isLoading}
      />

      {/* Terms & Conditions Checkbox */}
      <div className="flex items-center space-x-2 my-4">
        <input
          type="checkbox"
          id="terms"
          name="agreeTerms"
          checked={formData.agreeTerms}
          onChange={handleChange}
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
          onClick={() =>
            customToast.info("Coming Soon", "Google registration coming soon!")
          }
          disabled={isLoading}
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
