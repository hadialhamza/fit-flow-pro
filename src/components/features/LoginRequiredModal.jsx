"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const LoginRequiredModal = ({
  open,
  onClose,
  title = "You’re almost there",
  description = "Create a free account to unlock your real progress and stay consistent.",
}) => {
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md rounded-2xl bg-background border border-border p-6 text-center shadow-xl"
        >
          <h3 className="text-xl font-heading font-bold mb-2">
            {title}
          </h3>

          <p className="text-muted-foreground mb-6">
            {description}
          </p>

          <div className="flex flex-col gap-3">
            <Button size="lg">
              Create Free Account
            </Button>

            <Button
              variant="ghost"
              onClick={onClose}
            >
              Login
            </Button>
          </div>

          <button
            onClick={onClose}
            className="mt-4 text-sm text-muted-foreground hover:text-foreground"
          >
            Maybe later
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoginRequiredModal;