"use client";

import { Toaster as SonnerToaster } from "sonner";

const ToastProvider = () => {
  return (
    <SonnerToaster
      position="top-right"
      expand={false}
      richColors
      closeButton
      duration={4000}
      theme="system"
      toastOptions={{
        style: {
          borderRadius: "12px",
          fontFamily: "var(--font-body)",
          border: "1px solid var(--border)",
        },
        className: "group",
      }}
    />
  );
};

export default ToastProvider;
