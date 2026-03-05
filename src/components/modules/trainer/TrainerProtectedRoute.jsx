"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useAuth";
import Loader from "@/components/ui/Loader";

const TrainerProtectedRoute = ({ children }) => {
    const router = useRouter();
    const { data: user, isLoading } = useUser();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted || isLoading) return;

        if (!user) {
            router.push("/login");
        } else if (user.role !== "trainer" && user.role !== "admin") {
            // Only trainers and admins can access trainer dashboard
            router.push("/dashboard");
        }
    }, [user, isLoading, isMounted, router]);

    if (!isMounted || isLoading) {
        return <Loader fullScreen={true} />;
    }

    if (!user || (user.role !== "trainer" && user.role !== "admin")) {
        return null;
    }

    return <>{children}</>;
};

export default TrainerProtectedRoute;
