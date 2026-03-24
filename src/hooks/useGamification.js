import { useQuery } from "@tanstack/react-query";
import * as gamificationApi from "@/api/gamification.api";

export const useGamification = () => {
  const useUserProgress = () => {
    return useQuery({
      queryKey: ["gamification", "progress"],
      queryFn: gamificationApi.getUserProgress,
    });
  };

  const useLeaderboard = () => {
    return useQuery({
      queryKey: ["gamification", "leaderboard"],
      queryFn: gamificationApi.getLeaderboard,
    });
  };

  return {
    useUserProgress,
    useLeaderboard,
  };
};
