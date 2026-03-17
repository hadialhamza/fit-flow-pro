"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useAuth";
import Loader from "@/components/ui/Loader";

const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const { data: user, isLoading } = useUser();

  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isMounted || isLoading) return;

    if (!user) {
      router.push("/login");
    } else if (!user.isProfileComplete) {
      router.push("/onboarding");
    }
  }, [user, isLoading, isMounted, router]);

  if (!isMounted || isLoading) {
    return <Loader fullScreen={true} />;
  }

  if (!user || !user.isProfileComplete) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
