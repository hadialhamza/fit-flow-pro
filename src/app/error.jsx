"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global Error Caught:", error);
  }, [error]);

  return (
    <div className="min-h-[80vh] bg-background flex items-center justify-center relative overflow-hidden py-24">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-full pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[20%] w-72 h-72 bg-red-500/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[20%] right-[20%] w-72 h-72 bg-red-900/20 rounded-full blur-[100px]"
        />
      </div>
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-size-[3rem_3rem] pointer-events-none" />

      <Container className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        {/* Animated Error Icon Block */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative mb-8 flex items-center justify-center w-32 h-32"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-red-500/50 border-r-red-500/50"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 rounded-full border-2 border-transparent border-b-red-400/40 border-l-red-400/40"
          />

          <motion.div
            animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center justify-center w-24 h-24 rounded-full bg-red-500/10 border border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.2)]"
          >
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </motion.div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-2xl space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-heading font-black text-foreground tracking-tight">
            Oops!{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-orange-500">
              Something went wrong.
            </span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
            We encountered an unexpected error while processing your request.
            Our engineers have been notified and are working on it.
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Button
            size="lg"
            variant="danger"
            className="h-14 px-8 text-base group"
            icon={
              <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            }
            iconPlacement="left"
            onClick={() => reset()}
          >
            Try Again
          </Button>

          <Link href="/">
            <Button
              size="lg"
              className="h-14 px-8 text-base"
              icon={<Home className="w-5 h-5" />}
              iconPlacement="left"
            >
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </Container>
    </div>
  );
}
