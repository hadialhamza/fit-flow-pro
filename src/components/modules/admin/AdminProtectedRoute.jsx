"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useAuth";
import Loader from "@/components/ui/Loader";

const AdminProtectedRoute = ({ children }) => {
    const router = useRouter();
    const { data: user, isLoading } = useUser();

    const isMounted = useSyncExternalStore(
        () => () => { },
        () => true,
        () => false,
    );

    useEffect(() => {
        if (!isMounted || isLoading) return;

        if (!user) {
            router.push("/login");
        } else if (user.role !== "admin") {
            // Redirect regular users to their own dashboard
            router.push("/dashboard");
        }
    }, [user, isLoading, isMounted, router]);

    if (!isMounted || isLoading) {
        return <Loader fullScreen={true} />;
    }

    if (!user || user.role !== "admin") {
        return null;
    }

    return <>{children}</>;
};

export default AdminProtectedRoute;
