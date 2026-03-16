"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = "max-w-lg",
  className,
  hideHeader = false,
  preventCloseOnOutsideClick = false,
}) => {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleOutsideClick = (e) => {
    if (preventCloseOnOutsideClick) return;
    // We only want to close if the click is on the backdrop container itself
    if (e.target.id === "modal-backdrop-container") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Positioning Container */}
          <div
            id="modal-backdrop-container"
            className="absolute inset-0 z-10 flex items-center justify-center p-4 overflow-y-auto"
            onClick={handleOutsideClick}
          >
            {/* Modal Content */}
            <motion.div
              key="modal"
              className={cn(
                "relative bg-white dark:bg-zinc-950 w-full rounded-2xl border border-border shadow-2xl overflow-hidden pointer-events-auto text-foreground",
                maxWidth,
                className,
              )}
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Optional Glow Background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

              {/* Header */}
              {!hideHeader && (
                <div className="relative flex items-center justify-between p-6 border-b border-border bg-slate-50 dark:bg-white/5">
                  <div>
                    {title && (
                      <h3 className="text-xl font-heading font-bold flex items-center gap-2 text-foreground">
                        {title}
                      </h3>
                    )}
                    {description && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {description}
                      </p>
                    )}
                  </div>
                  {onClose && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={onClose}
                      aria-label="Close modal"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              )}

              {/* Body */}
              <div className="relative z-10 max-h-[95vh] overflow-y-auto">{children}</div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
