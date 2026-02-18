"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowDownNarrowWide } from "lucide-react";
import React from "react";

export default function CTA() {
    return (
        <div className="bg-primary/90 flex flex-col items-center justify-center px-8 py-12 md:py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                Ready to Take Control of Your Fitness?
            </h2>

            <p className="md:text-lg text-gray-200 mb-10 max-w-2xl mx-auto">
                Join thousands of users who are training smarter, tracking better,
                and transforming faster with FitFlow Pro.
            </p>

            <Link href="/register">
                <Button
                    size="lg"
                    className="bg-accent/85 text-white text-lg px-10 py-5 flex items-center gap-2"
                >
                    Create Free Account
                    <ArrowDownNarrowWide className="w-7 h-7 rotate-270" />
                </Button>
            </Link>
        </div>
    );
}