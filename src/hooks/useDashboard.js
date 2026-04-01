import { useQuery } from "@tanstack/react-query";
import { getDashboardSummary } from "@/api/dashboard.api";

export const useDashboardSummary = () => {
  // Use user's local timezone date string instead of relying on server UTC
  const today = new Date();
  const todayDateStr = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, '0') + "-" + String(today.getDate()).padStart(2, '0');

  return useQuery({
    queryKey: ["dashboard", "summary", todayDateStr],
    queryFn: () => getDashboardSummary(todayDateStr),
    staleTime: 0, // Always fetch fresh data on mount (avoid 0 data bug)
  });
};
