"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { customToast } from "@/components/ui/customToast";
import { format } from "date-fns";
import * as nutritionApi from "@/api/nutrition.api";

export const useNutrition = () => {
  const queryClient = useQueryClient();

  // ============================================
  // OLD APIs - Meal Library System
  // ============================================

  // 1. Hook to Create a Meal in Library
  const useCreateMeal = () => {
    return useMutation({
      mutationFn: nutritionApi.createMeal,
      onSuccess: () => {
        customToast.success("Success", "Meal created successfully!");
        queryClient.invalidateQueries({ queryKey: ["mealLibrary"] });
      },
      onError: (error) => {
        const message =
          error.response?.data?.message || "Failed to create meal.";
        customToast.error("Error", message);
      },
    });
  };

  // 2. Hook to Get Meals from Library
  const useMealLibrary = (filters = {}) => {
    return useQuery({
      queryKey: ["mealLibrary", filters],
      queryFn: () => nutritionApi.getMeals(filters),
      staleTime: 1000 * 60 * 10, // 10 minutes
    });
  };

  // 3. Hook to Log Meal from Library
  const useLogMealFromLibrary = () => {
    return useMutation({
      mutationFn: nutritionApi.logMealFromLibrary,
      onSuccess: (_, variables) => {
        customToast.success("Success", "Meal logged from library!");
        queryClient.invalidateQueries({
          queryKey: ["dailySummary", variables.date],
        });
        queryClient.invalidateQueries({ queryKey: ["gamification"] });
        queryClient.invalidateQueries({ queryKey: ["challenges-my"] });
      },
      onError: (error) => {
        const message =
          error.response?.data?.message || "Failed to log meal from library.";
        customToast.error("Error", message);
      },
    });
  };

  // 4. Hook to Get Daily Summary (Old Version)
  const useDailySummary = (dateString) => {
    const effectiveDate = dateString || format(new Date(), "yyyy-MM-dd");

    return useQuery({
      queryKey: ["dailySummary", effectiveDate],
      queryFn: () => nutritionApi.getDailySummary(effectiveDate),
      staleTime: 1000 * 60 * 5,
    });
  };

  // ============================================
  // NEW APIs - Direct Meal Logging
  // ============================================

  // 5. Hook to Log a Meal Directly
  const useLogMealDirect = () => {
    return useMutation({
      mutationFn: nutritionApi.logMealDirect,
      onSuccess: (_, variables) => {
        customToast.success("Success", "Meal logged successfully!");
        queryClient.invalidateQueries({
          queryKey: ["dailyNutrition", variables.date],
        });
        queryClient.invalidateQueries({ queryKey: ["gamification"] });
        queryClient.invalidateQueries({ queryKey: ["challenges-my"] });
      },
      onError: (error) => {
        const message = error.response?.data?.message || "Failed to log meal.";
        customToast.error("Error", message);
      },
    });
  };

  // 6. Hook to Get Daily Nutrition (New Version)
  const useDailyNutrition = (dateString) => {
    const effectiveDate = dateString || format(new Date(), "yyyy-MM-dd");

    return useQuery({
      queryKey: ["dailyNutrition", effectiveDate],
      queryFn: () => nutritionApi.getDailyNutrition(effectiveDate),
      staleTime: 1000 * 60 * 5,
    });
  };

  // 7. Hook to Delete a Meal
  const useDeleteMeal = () => {
    return useMutation({
      mutationFn: nutritionApi.deleteMeal,
      onSuccess: () => {
        customToast.success("Success", "Meal deleted.");
        queryClient.invalidateQueries({ queryKey: ["dailyNutrition"] });
        queryClient.invalidateQueries({ queryKey: ["dailySummary"] });
        queryClient.invalidateQueries({ queryKey: ["gamification"] });
        queryClient.invalidateQueries({ queryKey: ["challenges-my"] });
      },
      onError: (error) => {
        const message =
          error.response?.data?.message || "Failed to delete meal.";
        customToast.error("Error", message);
      },
    });
  };

  return {
    // Old API hooks
    useCreateMeal,
    useMealLibrary,
    useLogMealFromLibrary,
    useDailySummary,
    // New API hooks
    useLogMealDirect,
    useDailyNutrition,
    useDeleteMeal,
  };
};
