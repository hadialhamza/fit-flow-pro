"use client";

import { useTheme } from "next-themes";
import { Toaster as SonnerToaster } from "sonner";

const ToastProvider = () => {
  const { theme, resolvedTheme } = useTheme();

  return (
    <SonnerToaster
      position="top-right"
      expand={false}
      duration={5000}
      theme={resolvedTheme || theme || "system"}
    />
  );
};

export default ToastProvider;
