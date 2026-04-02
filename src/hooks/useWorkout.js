import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { customToast } from "@/components/ui/customToast";
import * as workoutApi from "@/api/workout.api";

// Query Keys
export const workoutKeys = {
  all: ["workouts"],
  today: () => [...workoutKeys.all, "today"],
  history: () => [...workoutKeys.all, "history"],
  summary: () => [...workoutKeys.all, "summary"],
};

/**
 * Hook to fetch today's workouts.
 */
export const useWorkoutsToday = () => {
  return useQuery({
    queryKey: workoutKeys.today(),
    queryFn: workoutApi.getTodayWorkouts,
  });
};

/**
 * Hook to fetch user's full workout history.
 */
export const useWorkoutHistory = () => {
  return useQuery({
    queryKey: workoutKeys.history(),
    queryFn: workoutApi.getWorkoutHistory,
  });
};

/**
 * Hook to fetch user's weekly summary (total workouts, calories).
 */
export const useWorkoutSummary = () => {
  return useQuery({
    queryKey: workoutKeys.summary(),
    queryFn: workoutApi.getWeeklySummary,
  });
};

/**
 * Hook to log a new workout.
 */
export const useLogWorkoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: workoutApi.logWorkout,
    onSuccess: () => {
      // Invalidate queries so UI re-fetches latest workouts
      queryClient.invalidateQueries({ queryKey: workoutKeys.today() });
      queryClient.invalidateQueries({ queryKey: workoutKeys.summary() });
      queryClient.invalidateQueries({ queryKey: workoutKeys.history() });
      queryClient.invalidateQueries({ queryKey: ["gamification"] });
      queryClient.invalidateQueries({ queryKey: ["challenges-my"] });
      
      // Invalidate performance queries for real-time updates
      queryClient.invalidateQueries({ queryKey: ["performance"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["exercise-breakdown"] });
      
      customToast.success("Success", "Workout logged successfully!");
    },
    onError: (error) => {
      const message = error.response?.data?.message || "Failed to log workout";
      customToast.error("Error", message);
    },
  });
};

/**
 * Hook to delete a workout.
 */
export const useDeleteWorkoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: workoutApi.deleteWorkout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutKeys.today() });
      queryClient.invalidateQueries({ queryKey: workoutKeys.summary() });
      queryClient.invalidateQueries({ queryKey: workoutKeys.history() });
      queryClient.invalidateQueries({ queryKey: ["gamification"] });
      queryClient.invalidateQueries({ queryKey: ["challenges-my"] });
      
      // Invalidate performance queries for real-time updates
      queryClient.invalidateQueries({ queryKey: ["performance"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["exercise-breakdown"] });
      
      customToast.success("Success", "Workout deleted!");
    },
    onError: (error) => {
      const message =
        error.response?.data?.message || "Failed to delete workout";
      customToast.error("Error", message);
    },
  });
};
