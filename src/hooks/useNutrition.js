"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { customToast } from "@/components/ui/customToast";
import { format } from "date-fns";
import * as nutritionApi from "@/api/nutrition.api";

export const useNutrition = () => {
  const queryClient = useQueryClient();

  // 1. Hook to Log a Meal
  const useLogMeal = () => {
    return useMutation({
      mutationFn: nutritionApi.logMeal,
      onSuccess: (_, variables) => {
        // variables.date contains the date string we just logged against
        customToast.success("Success", "Meal logged successfully!");
        queryClient.invalidateQueries({
          queryKey: ["dailyNutrition", variables.date],
        });
        queryClient.invalidateQueries({ queryKey: ["gamification"] });
      },
      onError: (error) => {
        const message = error.response?.data?.message || "Failed to log meal.";
        customToast.error("Error", message);
      },
    });
  };

  // 2. Hook to Get Daily Nutrition
  const useDailyNutrition = (dateString) => {
    // If no explicit date string provided, use today's date formatted as YYYY-MM-DD
    const effectiveDate = dateString || format(new Date(), "yyyy-MM-dd");

    return useQuery({
      queryKey: ["dailyNutrition", effectiveDate],
      queryFn: () => nutritionApi.getDailyNutrition(effectiveDate),
      // Keep fetching even if date changes slowly
      staleTime: 1000 * 60 * 5,
    });
  };

  // 3. Hook to Delete a Meal
  const useDeleteMeal = () => {
    return useMutation({
      mutationFn: nutritionApi.deleteMeal,
      onSuccess: () => {
        customToast.success("Success", "Meal deleted.");
        // Invalidate all dailyNutrition since we might not have the precise date in context
        queryClient.invalidateQueries({ queryKey: ["dailyNutrition"] });
        queryClient.invalidateQueries({ queryKey: ["gamification"] });
      },
      onError: (error) => {
        const message =
          error.response?.data?.message || "Failed to delete meal.";
        customToast.error("Error", message);
      },
    });
  };

  return {
    useLogMeal,
    useDailyNutrition,
    useDeleteMeal,
  };
};
