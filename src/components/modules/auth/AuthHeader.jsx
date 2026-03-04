"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const AuthHeader = () => {
    return (
        <div className="flex items-center justify-center md:justify-between w-full p-4">
            <Logo variant="full" />
            <Link href="/">
                <Button
                    className="hidden md:flex text-muted-foreground"
                    variant="ghost"
                    size="sm"
                    icon={<ArrowLeft className="w-4 h-4" />}
                    iconPlacement="left"
                >
                    Back to Home
                </Button>
            </Link>
        </div>
    );
};

export default AuthHeader;
