import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as exerciseApi from "@/api/exercise.api";
import { customToast } from "@/components/ui/customToast";

export const useExercise = () => {
  const queryClient = useQueryClient();

  // Fetch exercises with pagination
  const useGetAllExercises = (filters = {}) => {
    return useQuery({
      queryKey: ["exercises", filters],
      queryFn: () => exerciseApi.getAllExercises(filters),
      staleTime: 1000 * 60 * 10,
      placeholderData: (previousData) => previousData,
    });
  };

  // Create Exercise
  const useCreateExercise = () => {
    return useMutation({
      mutationFn: exerciseApi.createExercise,
      onSuccess: () => {
        queryClient.invalidateQueries(["exercises"]);
        customToast.success("Exercise created successfully!");
      },
      onError: (error) => {
        customToast.error("Error", error?.response?.data?.message || "Failed to create exercise");
      },
    });
  };

  // Update Exercise
  const useUpdateExercise = () => {
    return useMutation({
      mutationFn: exerciseApi.updateExercise,
      onSuccess: () => {
        queryClient.invalidateQueries(["exercises"]);
        customToast.success("Exercise updated successfully!");
      },
      onError: (error) => {
        customToast.error("Error", error?.response?.data?.message || "Failed to update exercise");
      },
    });
  };

  // Delete Exercise
  const useDeleteExercise = () => {
    return useMutation({
      mutationFn: exerciseApi.deleteExercise,
      onSuccess: () => {
        queryClient.invalidateQueries(["exercises"]);
        customToast.success("Exercise deleted successfully!");
      },
      onError: (error) => {
        customToast.error("Error", error?.response?.data?.message || "Failed to delete exercise");
      },
    });
  };

  return {
    useGetAllExercises,
    useCreateExercise,
    useUpdateExercise,
    useDeleteExercise,
  };
};
