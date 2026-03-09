import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as badgeApi from "@/api/badge.api";
import { customToast } from "@/components/ui/customToast";

export const useBadge = () => {
    const queryClient = useQueryClient();

    // Fetch all badges
    const useGetAllBadges = () => {
        return useQuery({
            queryKey: ["badges"],
            queryFn: badgeApi.getAllBadges,
        });
    };

    // Create Badge
    const useCreateBadge = () => {
        return useMutation({
            mutationFn: badgeApi.createBadge,
            onSuccess: () => {
                queryClient.invalidateQueries(["badges"]);
                customToast.success("Success", "Badge created successfully!");
            },
            onError: (error) => {
                customToast.error("Error", error?.response?.data?.message || "Failed to create badge");
            },
        });
    };

    // Update Badge
    const useUpdateBadge = () => {
        return useMutation({
            mutationFn: badgeApi.updateBadge,
            onSuccess: () => {
                queryClient.invalidateQueries(["badges"]);
                customToast.success("Success", "Badge updated successfully!");
            },
            onError: (error) => {
                customToast.error("Error", error?.response?.data?.message || "Failed to update badge");
            },
        });
    };

    // Delete Badge
    const useDeleteBadge = () => {
        return useMutation({
            mutationFn: badgeApi.deleteBadge,
            onSuccess: () => {
                queryClient.invalidateQueries(["badges"]);
                customToast.success("Success", "Badge deleted successfully!");
            },
            onError: (error) => {
                customToast.error("Error", error?.response?.data?.message || "Failed to delete badge");
            },
        });
    };

    return {
        useGetAllBadges,
        useCreateBadge,
        useUpdateBadge,
        useDeleteBadge,
    };
};
