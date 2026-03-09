import { useQuery } from "@tanstack/react-query";
import * as analyticsApi from "@/api/analytics.api";

export const useAnalytics = () => {
    const useGetPlatformStats = () => {
        return useQuery({
            queryKey: ["platform-stats"],
            queryFn: analyticsApi.getPlatformStats,
        });
    };

    const useGetGrowthData = () => {
        return useQuery({
            queryKey: ["growth-data"],
            queryFn: analyticsApi.getGrowthData,
        });
    };

    const useGetWorkoutTrends = () => {
        return useQuery({
            queryKey: ["workout-trends"],
            queryFn: analyticsApi.getWorkoutTrends,
        });
    };

    const handleExport = async (type) => {
        try {
            await analyticsApi.exportReport(type);
        } catch (error) {
            console.error("Export failed", error);
        }
    };

    return {
        useGetPlatformStats,
        useGetGrowthData,
        useGetWorkoutTrends,
        handleExport,
    };
};
