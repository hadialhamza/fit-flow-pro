"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useAuth";
import Loader from "@/components/ui/Loader";

const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const { data: user, isLoading } = useUser();
  const [isMounting, setIsMounting] = useState(true);

  useEffect(() => {
    setIsMounting(false);
  }, []);

  useEffect(() => {
    if (!isMounting && !isLoading) {
      if (!user) {
        router.push("/login");
      } else if (!user.isProfileComplete) {
        router.push("/onboarding");
      }
    }
  }, [user, isLoading, isMounting, router]);

  if (isMounting || isLoading) {
    return <Loader fullScreen={true} />;
  }

  // Wait for redirect to happen if profile is incomplete or user not found
  if (!user || !user.isProfileComplete) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
