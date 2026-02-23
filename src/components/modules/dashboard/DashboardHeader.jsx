"use client";

import { useUser } from "@/hooks/useAuth";

export default function DashboardHeader() {
  const { data: user, isLoading } = useUser();

  const firstName = user?.name ? user.name.split(" ")[0] : "there";

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 className="text-3xl font-bold tracking-tight flex items-center">
          Hello,{" "}
          {isLoading ? (
            <span className="inline-block w-24 h-8 bg-secondary animate-pulse rounded-md ml-2"></span>
          ) : (
            <span className="text-primary ml-1">{firstName}</span>
          )}
          ! 👋
        </h2>
        <p className="text-muted-foreground">
          Here's your daily activity summary.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium border border-primary/20 shadow-sm">
          📅 Today,{" "}
          {new Date().toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          })}
        </div>
      </div>
    </div>
  );
}
