"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowDownNarrowWide } from "lucide-react";
import React from "react";
import { motion } from "motion/react";

export default function CTA() {
  return (
    <motion.div
      className="bg-primary/90 flex flex-col items-center justify-center px-8 py-12 md:py-20 text-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-white mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        Ready to Take Control of Your Fitness?
      </motion.h2>

      <motion.p
        className="md:text-lg text-gray-200 mb-10 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        Join thousands of users who are training smarter, tracking better, and
        transforming faster with FitFlow Pro.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link href="/register">
          <Button
            size="lg"
            className="bg-accent/85 text-white text-lg px-10 py-5 flex items-center gap-2 hover:bg-accent transition-all"
          >
            Create Free Account
            <motion.div
              animate={{ rotate: 360, y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDownNarrowWide className="w-7 h-7 rotate-270" />
            </motion.div>
          </Button>
        </Link>
      </motion.div>
    </motion.div>
  );
}
