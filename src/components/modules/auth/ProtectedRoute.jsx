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
    if (!isMounting && !isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, isMounting, router]);

  if (isMounting || isLoading) {
    return <Loader fullScreen={true} />;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
