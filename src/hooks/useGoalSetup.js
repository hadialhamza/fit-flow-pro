import { useMutation, useQueryClient } from "@tanstack/react-query";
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
