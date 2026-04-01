import { useQuery } from "@tanstack/react-query";
import * as gamificationApi from "@/api/gamification.api";

export const useGamification = () => {
  const useUserProgress = () => {
    return useQuery({
      queryKey: ["gamification", "progress"],
      queryFn: gamificationApi.getUserProgress,
      refetchInterval: 30000, // Refetch every 30 seconds
      refetchOnWindowFocus: true,
    });
  };

  const useLeaderboard = () => {
    return useQuery({
      queryKey: ["gamification", "leaderboard"],
      queryFn: gamificationApi.getLeaderboard,
      refetchInterval: 60000, // Refetch every minute
      refetchOnWindowFocus: true,
    });
  };

  return {
    useUserProgress,
    useLeaderboard,
  };
};
