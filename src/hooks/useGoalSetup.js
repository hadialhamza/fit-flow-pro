import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { setFitnessGoal } from "@/api/user.api.js";

// Save Goal Mutation
export const useSaveGoal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (goalData) => {
      return await setFitnessGoal(goalData);
    },
    onSuccess: () => {
      // Invalidate the authUser query so the frontend gets the latest fitnessGoal
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });
};

// Log Weight Mutation
export const useLogWeight = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      // Import dynamically or explicitly. Need to import logWeight at top.
      const { logWeight } = await import("@/api/user.api.js");
      return await logWeight(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      queryClient.invalidateQueries({ queryKey: ["goalProgress"] });
      // We don't toast here to avoid spam if logged from modal, but can if needed.
    },
  });
};

// Fetch Goal Progress Query
export const useGoalProgress = () => {
  return useQuery({
    queryKey: ["goalProgress"],
    queryFn: async () => {
      const { fetchGoalProgress } = await import("@/api/user.api.js");
      return await fetchGoalProgress();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
