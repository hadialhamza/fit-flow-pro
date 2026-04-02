import { useQuery } from "@tanstack/react-query";
import * as performanceApi from "@/api/performance.api";

export const useWeeklyReport = () => {
    return useQuery({
        queryKey: ["performance", "weekly"],
        queryFn: performanceApi.getWeeklyReport,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};

export const useMonthlyReport = () => {
    return useQuery({
        queryKey: ["performance", "monthly"],
        queryFn: performanceApi.getMonthlyReport,
        staleTime: 10 * 60 * 1000, // 10 minutes
    });
};

export const useExerciseBreakdown = (period = "weekly") => {
    return useQuery({
        queryKey: ["performance", "exercises", period],
        queryFn: () => performanceApi.getExerciseBreakdown(period),
        staleTime: 10 * 60 * 1000,
    });
};
